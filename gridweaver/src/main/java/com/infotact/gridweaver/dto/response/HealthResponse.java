package com.infotact.gridweaver.dto.response;

import java.time.Instant;

/**
 * Health and runtime diagnostics payload exposing Java 21 Virtual Thread status.
 */
public record HealthResponse(
		String status,
		String application,
		String javaVersion,
		boolean virtualThreadsEnabled,
		String activeThreadName,
		Instant timestamp
) {
}
