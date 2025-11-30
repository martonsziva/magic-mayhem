package com.magicmayhem;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.RestController;

@SpringBootApplication
@RestController
public class MagicMayhemApplication {
	// start the application
	public static void main(String[] args) {
		SpringApplication.run(MagicMayhemApplication.class, args);
	}
}
