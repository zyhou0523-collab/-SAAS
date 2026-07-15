package com.supplychain.saas.platform.bootstrap.config;

import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.List;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.MediaType;
import org.springframework.http.converter.HttpMessageConverter;
import org.springframework.http.converter.json.MappingJackson2HttpMessageConverter;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration
public class JsonEncodingConfig implements WebMvcConfigurer {

    @Override
    public void extendMessageConverters(List<HttpMessageConverter<?>> converters) {
        for (HttpMessageConverter<?> converter : converters) {
            if (converter instanceof MappingJackson2HttpMessageConverter jacksonConverter) {
                List<MediaType> mediaTypes = new ArrayList<>(jacksonConverter.getSupportedMediaTypes());
                MediaType jsonUtf8 = new MediaType(MediaType.APPLICATION_JSON, StandardCharsets.UTF_8);
                MediaType problemJsonUtf8 = new MediaType("application", "problem+json", StandardCharsets.UTF_8);
                MediaType streamJsonUtf8 = new MediaType("application", "stream+json", StandardCharsets.UTF_8);
                if (!mediaTypes.contains(jsonUtf8)) {
                    mediaTypes.add(0, jsonUtf8);
                }
                if (!mediaTypes.contains(problemJsonUtf8)) {
                    mediaTypes.add(problemJsonUtf8);
                }
                if (!mediaTypes.contains(streamJsonUtf8)) {
                    mediaTypes.add(streamJsonUtf8);
                }
                jacksonConverter.setSupportedMediaTypes(mediaTypes);
            }
        }
    }
}
