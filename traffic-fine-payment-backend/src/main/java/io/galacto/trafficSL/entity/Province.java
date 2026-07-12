package io.galacto.trafficSL.entity;

import java.util.Arrays;
import java.util.List;

public enum Province {
    WESTERN,
    CENTRAL,
    SOUTHERN,
    NORTHERN,
    EASTERN,
    NORTH_WESTERN,
    NORTH_CENTRAL,
    UVA,
    SABARAGAMUWA;

    public static List<District> districtsOf(Province province) {
    return Arrays.stream(District.values())
            .filter(d -> d.getProvince() == province)
            .toList();
}
}
