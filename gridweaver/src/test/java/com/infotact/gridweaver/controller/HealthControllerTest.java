package com.infotact.gridweaver.controller;

import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.test.web.server.LocalServerPort;
import org.springframework.web.client.RestClient;

import static org.assertj.core.api.Assertions.assertThat;

@SpringBootTest(webEnvironment = SpringBootTest.WebEnvironment.RANDOM_PORT)
class HealthControllerTest {

	@LocalServerPort
	private int port;

	@Test
	void healthEndpointReturnsUpAndVirtualThreadEnabled() {
		RestClient client = RestClient.create("http://localhost:" + port);
		String body = client.get()
				.uri("/api/v1/health")
				.retrieve()
				.body(String.class);

		assertThat(body).contains("\"status\":\"UP\"");
		assertThat(body).contains("\"application\":\"gridweaver\"");
		assertThat(body).contains("\"virtualThreadsEnabled\":true");
		assertThat(body).contains("VirtualThread");
	}
}
