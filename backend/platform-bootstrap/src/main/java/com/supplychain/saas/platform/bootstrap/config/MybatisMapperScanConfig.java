package com.supplychain.saas.platform.bootstrap.config;

import org.apache.ibatis.annotations.Mapper;
import org.mybatis.spring.annotation.MapperScan;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration
@Profile({"dev", "test", "prod"})
@MapperScan(basePackages = "com.supplychain.saas", annotationClass = Mapper.class)
public class MybatisMapperScanConfig {
}
