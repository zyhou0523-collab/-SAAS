package com.supplychain.saas.platform.bootstrap.config;

import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI platformOpenApi() {
        return new OpenAPI()
            .info(new Info()
                .title("Supply Chain SaaS Platform API")
                .version("0.1.0")
                .description("Platform foundation APIs for tenant, permission, MDM, file, message, integration, and report modules."));
    }
}
