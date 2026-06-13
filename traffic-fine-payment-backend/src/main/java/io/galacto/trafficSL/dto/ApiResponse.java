package io.galacto.trafficSL.dto;

import java.util.Map;

import com.fasterxml.jackson.annotation.JsonInclude;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
@JsonInclude(JsonInclude.Include.NON_NULL)
public class ApiResponse {
    private String message;
    private boolean success;
    private Object data;
    private Map<String, String> errors;

    public static ApiResponse ok(String message) {
        return new ApiResponse(message, true, null, null);
    }

    public static ApiResponse ok() {
        return new ApiResponse(null, true, null, null);
    }

    public static ApiResponse ok(Object data) {
        return new ApiResponse(null, true, data, null);
    }

    public static ApiResponse ok(String message, Object data) {
        return new ApiResponse(message, true, data, null);
    }

    public static ApiResponse failed(String message) {
        return new ApiResponse(message, false, null, null);
    }
}