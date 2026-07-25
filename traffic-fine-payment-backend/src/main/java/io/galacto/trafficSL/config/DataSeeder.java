package io.galacto.trafficSL.config;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import io.galacto.trafficSL.entity.District;
import io.galacto.trafficSL.entity.Fine;
import io.galacto.trafficSL.entity.FineCategory;
import io.galacto.trafficSL.entity.FineStatus;
import io.galacto.trafficSL.entity.Payment;
import io.galacto.trafficSL.entity.PaymentMethod;
import io.galacto.trafficSL.entity.Profile;
import io.galacto.trafficSL.entity.Role;
import io.galacto.trafficSL.entity.User;
import io.galacto.trafficSL.repository.FineCategoryRepository;
import io.galacto.trafficSL.repository.FineRepository;
import io.galacto.trafficSL.repository.PaymentRepository;
import io.galacto.trafficSL.repository.UserRepository;

/**
 * Seeds the reference data the application needs to be usable on a fresh
 * database: the fine-category catalog, one account per role, and a handful of
 * sample fines so the admin dashboard renders with real shape.
 *
 * Every insert is guarded by an existence check, so this is safe to run on
 * every startup — it fills in what is missing and leaves everything else alone.
 * That matters because the schema is managed by {@code ddl-auto=update} rather
 * than migrations, so there is no other place for baseline data to live.
 */
@Component
public class DataSeeder implements CommandLineRunner {

    private static final Logger log = LoggerFactory.getLogger(DataSeeder.class);

    /**
     * Phone numbers are stored in E.164 (+94...) form. The registration
     * validator also accepts 07XXXXXXXX, but Twilio rejects that shape — so
     * seeded officers use the format that actually delivers.
     */
    private static final String OFFICER_PHONE = "+94771234567";
    private static final String ADMIN_PHONE = "+94772345678";
    private static final String DRIVER_PHONE = "+94773456789";

    private static final String OFFICER_EMAIL = "officer@police.lk";
    private static final String ADMIN_EMAIL = "admin@police.lk";
    private static final String DRIVER_EMAIL = "driver@example.lk";
    private static final String DEFAULT_PASSWORD = "Password@123";

    private final UserRepository userRepository;
    private final FineCategoryRepository fineCategoryRepository;
    private final FineRepository fineRepository;
    private final PaymentRepository paymentRepository;
    private final PasswordEncoder passwordEncoder;

    public DataSeeder(
            UserRepository userRepository,
            FineCategoryRepository fineCategoryRepository,
            FineRepository fineRepository,
            PaymentRepository paymentRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.fineCategoryRepository = fineCategoryRepository;
        this.fineRepository = fineRepository;
        this.paymentRepository = paymentRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(String... args) {
        seedCategories();

        // Staff accounts carry a badge number; drivers carry a licence and NIC.
        User officer = seedUser(OFFICER_EMAIL, "Inspector S. Fernando", OFFICER_PHONE,
                Role.OFFICER, "SLP-4471", null, null);
        seedUser(ADMIN_EMAIL, "DIG A. Wickramasinghe", ADMIN_PHONE,
                Role.ADMIN, "SLP-0012", null, null);
        User driver = seedUser(DRIVER_EMAIL, "Nimal Perera", DRIVER_PHONE,
                Role.USER, null, "B1234567", "199012345678");

        seedFines(officer, driver);

        log.info("Seed data ready. Demo accounts (password '{}'): {} [OFFICER], {} [ADMIN], {} [USER]",
                DEFAULT_PASSWORD, OFFICER_EMAIL, ADMIN_EMAIL, DRIVER_EMAIL);
        log.info("Admin '{}' also holds a badge number so it can act as an officer if role hierarchy is enabled.",
                ADMIN_EMAIL);
    }

    /**
     * The official offence catalog. Amounts are the spot-fine figures used by
     * the Sri Lanka Police; they are what {@code FineCategory.standardAmount}
     * is meant to hold.
     */
    private void seedCategories() {
        record CategorySeed(String category, String description, long amount) {}

        List<CategorySeed> seeds = List.of(
                new CategorySeed("SPEEDING", "Exceeding the posted speed limit", 3000),
                new CategorySeed("NO_LICENCE", "Driving without a valid driving licence", 2500),
                new CategorySeed("DRINK_DRIVING", "Driving under the influence of alcohol", 25000),
                new CategorySeed("RED_LIGHT", "Failing to stop at a red traffic light", 3000),
                new CategorySeed("NO_HELMET", "Riding a motorcycle without a helmet", 1000),
                new CategorySeed("MOBILE_PHONE", "Using a mobile phone while driving", 2000),
                new CategorySeed("ILLEGAL_PARKING", "Parking in a prohibited area", 1000),
                new CategorySeed("NO_INSURANCE", "Driving without valid third-party insurance", 2500),
                new CategorySeed("NO_SEATBELT", "Failing to wear a seatbelt", 1000),
                new CategorySeed("RECKLESS_DRIVING", "Reckless or dangerous driving", 5000));

        int created = 0;
        for (CategorySeed seed : seeds) {
            if (fineCategoryRepository.findByCategory(seed.category()).isPresent()) {
                continue;
            }
            fineCategoryRepository.save(FineCategory.builder()
                    .category(seed.category())
                    .description(seed.description())
                    .standardAmount(BigDecimal.valueOf(seed.amount()))
                    .build());
            created++;
        }

        if (created > 0) {
            log.info("Seeded {} fine categories.", created);
        }
    }

    /**
     * Creates an account if the email is not already taken. Roles are assigned
     * directly here because {@code AuthService.register} always creates a USER —
     * this is the intended provisioning path for staff accounts.
     */
    private User seedUser(String email, String fullName, String phone, Role role,
            String badgeNumber, String licenseNumber, String nic) {
        return userRepository.findByEmail(email).orElseGet(() -> {
            User user = new User();
            user.setEmail(email);
            user.setPasswordHash(passwordEncoder.encode(DEFAULT_PASSWORD));
            user.setRole(role);

            Profile profile = new Profile();
            profile.setFullName(fullName);
            profile.setPhoneNumber(phone);
            profile.setBadgeNumber(badgeNumber);
            profile.setLicenseNumber(licenseNumber);
            profile.setNic(nic);
            profile.setUser(user);

            // Profile cascades from User (CascadeType.ALL on the OneToOne).
            user.setProfile(profile);

            User saved = userRepository.save(user);
            log.info("Seeded {} account: {}", role, email);
            return saved;
        });
    }

    /**
     * Sample fines spread across districts, categories and statuses so the
     * admin dashboard's district-collection and category-breakdown views have
     * something meaningful to render instead of an empty state.
     */
    private void seedFines(User officer, User driver) {
        if (fineRepository.count() > 0) {
            return;
        }

        record FineSeed(String vehicle, String category, District district, FineStatus status, int daysAgo) {}

        List<FineSeed> seeds = List.of(
                new FineSeed("WP CAB-1234", "SPEEDING", District.COLOMBO, FineStatus.PAID, 30),
                new FineSeed("WP CAR-5678", "RED_LIGHT", District.COLOMBO, FineStatus.PAID, 24),
                new FineSeed("WP KL-9012", "ILLEGAL_PARKING", District.COLOMBO, FineStatus.PENDING, 5),
                new FineSeed("WP GA-3456", "MOBILE_PHONE", District.GAMPAHA, FineStatus.PAID, 20),
                new FineSeed("WP GB-7890", "NO_SEATBELT", District.GAMPAHA, FineStatus.PENDING, 3),
                new FineSeed("SP GL-2345", "SPEEDING", District.GALLE, FineStatus.PAID, 18),
                new FineSeed("SP MT-6789", "NO_HELMET", District.MATARA, FineStatus.PENDING, 8),
                new FineSeed("CP KY-1122", "DRINK_DRIVING", District.KANDY, FineStatus.PAID, 15),
                new FineSeed("CP KZ-3344", "RECKLESS_DRIVING", District.KANDY, FineStatus.PENDING, 2),
                new FineSeed("NP JF-5566", "NO_INSURANCE", District.JAFFNA, FineStatus.PENDING, 11),
                new FineSeed("NW KG-7788", "NO_LICENCE", District.KURUNEGALA, FineStatus.PAID, 26),
                new FineSeed("SG RT-9900", "SPEEDING", District.RATNAPURA, FineStatus.PENDING, 6));

        List<Fine> fines = new ArrayList<>();
        for (FineSeed seed : seeds) {
            FineCategory category = fineCategoryRepository.findByCategory(seed.category()).orElse(null);
            if (category == null) {
                continue;
            }

            LocalDateTime issuedAt = LocalDateTime.now().minusDays(seed.daysAgo());

            fines.add(Fine.builder()
                    .vehicleNumber(seed.vehicle())
                    .driver(driver)
                    .officer(officer)
                    .category(category)
                    .district(seed.district())
                    .amount(category.getStandardAmount().doubleValue())
                    .status(seed.status())
                    .issuedAt(issuedAt)
                    .dueAt(issuedAt.plusDays(14))
                    .build());
        }

        fineRepository.saveAll(fines);
        log.info("Seeded {} sample fines across {} districts.",
                fines.size(),
                fines.stream().map(Fine::getDistrict).distinct().count());

        seedPaymentsForPaidFines(fines);
    }

    /**
     * Every PAID fine needs a matching Payment row. The dashboard derives
     * total collections from the payments table while the district breakdown
     * derives them from PAID fines — seeding only one of the two would make
     * those two views contradict each other.
     */
    private void seedPaymentsForPaidFines(List<Fine> fines) {
        List<Payment> payments = new ArrayList<>();

        for (Fine fine : fines) {
            if (fine.getStatus() != FineStatus.PAID) {
                continue;
            }

            // Alternate channel so the admin portal's web/mobile split is not
            // uniformly one-sided.
            PaymentMethod method = payments.size() % 2 == 0
                    ? PaymentMethod.WEB
                    : PaymentMethod.MOBILE;

            payments.add(Payment.builder()
                    .fine(fine)
                    .paymentMethod(method)
                    .amountPaid(fine.getAmount())
                    .paidAt(fine.getIssuedAt().plusDays(2))
                    .build());
        }

        paymentRepository.saveAll(payments);
        log.info("Seeded {} payments for the paid sample fines.", payments.size());
    }
}
