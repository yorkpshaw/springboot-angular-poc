package com.poc.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.jdbc.DataSourceAutoConfiguration;

@SpringBootApplication(exclude = {DataSourceAutoConfiguration.class})
public class SpringBootAngularPocApplication {

	public static void main(String[] args) {
		SpringApplication.run(SpringBootAngularPocApplication.class, args);
	}

}
