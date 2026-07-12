package io.galacto.trafficSL.entity;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

import org.junit.jupiter.api.Test;

class RoleAttributeConverterTest {

    private final RoleAttributeConverter converter = new RoleAttributeConverter();

    @Test
    void convertsRoleToUppercaseDatabaseValue() {
        assertEquals("DRIVER", converter.convertToDatabaseColumn(Role.DRIVER));
    }

    @Test
    void convertsDatabaseValueBackToRole() {
        assertEquals(Role.DRIVER, converter.convertToEntityAttribute("DRIVER"));
    }

    @Test
    void handlesNulls() {
        assertNull(converter.convertToDatabaseColumn(null));
        assertNull(converter.convertToEntityAttribute(null));
    }
}
