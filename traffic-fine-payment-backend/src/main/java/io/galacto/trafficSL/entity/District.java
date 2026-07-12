package io.galacto.trafficSL.entity;

public enum District {
    COLOMBO(Province.WESTERN),
    GAMPAHA(Province.WESTERN),
    KALUTARA(Province.WESTERN),

    KANDY(Province.CENTRAL),
    MATALE(Province.CENTRAL),
    NUWARA_ELIYA(Province.CENTRAL),

    GALLE(Province.SOUTHERN),
    MATARA(Province.SOUTHERN),
    HAMBANTOTA(Province.SOUTHERN),

    JAFFNA(Province.NORTHERN),
    KILINOCHCHI(Province.NORTHERN),
    MANNAR(Province.NORTHERN),
    VAVUNIYA(Province.NORTHERN),
    MULLAITIVU(Province.NORTHERN),

    BATTICALOA(Province.EASTERN),
    AMPARA(Province.EASTERN),
    TRINCOMALEE(Province.EASTERN),

    KURUNEGALA(Province.NORTH_WESTERN),
    PUTTALAM(Province.NORTH_WESTERN),

    ANURADHAPURA(Province.NORTH_CENTRAL),
    POLONNARUWA(Province.NORTH_CENTRAL),

    BADULLA(Province.UVA),
    MONERAGALA(Province.UVA),

    RATNAPURA(Province.SABARAGAMUWA),
    KEGALLE(Province.SABARAGAMUWA);

    private final Province province;

    District(Province province) {
        this.province = province;
    }

    public Province getProvince() {
        return province;
    }
}