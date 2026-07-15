package com.supplychain.saas.platform.bootstrap.config;

import java.lang.reflect.InvocationHandler;
import java.lang.reflect.Proxy;
import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.beans.BeansException;
import org.springframework.beans.factory.FactoryBean;
import org.springframework.beans.factory.config.ConfigurableListableBeanFactory;
import org.springframework.beans.factory.support.BeanDefinitionRegistry;
import org.springframework.beans.factory.support.BeanDefinitionRegistryPostProcessor;
import org.springframework.beans.factory.support.RootBeanDefinition;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;

@Configuration(proxyBeanMethods = false)
@Profile("preview")
public class PreviewMapperFallbackConfig implements BeanDefinitionRegistryPostProcessor {

    private static final String[] SRM_MAPPER_CLASS_NAMES = {
        "com.supplychain.saas.module.srm.mapper.SrmDashboardMapper",
        "com.supplychain.saas.module.srm.mapper.SrmDeliveryIntegrationLogMapper",
        "com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmDeliveryNoticeMapper",
        "com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmFulfillmentResultMapper",
        "com.supplychain.saas.module.srm.mapper.SrmInquiryLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmInquiryMapper",
        "com.supplychain.saas.module.srm.mapper.SrmInquirySupplierMapper",
        "com.supplychain.saas.module.srm.mapper.SrmInvoiceMapper",
        "com.supplychain.saas.module.srm.mapper.SrmModuleLicenseMapper",
        "com.supplychain.saas.module.srm.mapper.SrmOrderChangeRecordMapper",
        "com.supplychain.saas.module.srm.mapper.SrmOrderConfirmMapper",
        "com.supplychain.saas.module.srm.mapper.SrmPriceCompareMapper",
        "com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderEventMapper",
        "com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmPurchaseOrderMapper",
        "com.supplychain.saas.module.srm.mapper.SrmQuotationLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmQuotationMapper",
        "com.supplychain.saas.module.srm.mapper.SrmReconciliationLineMapper",
        "com.supplychain.saas.module.srm.mapper.SrmReconciliationMapper",
        "com.supplychain.saas.module.srm.mapper.SrmSupplierMapper",
        "com.supplychain.saas.module.srm.mapper.SrmSupplierPortalMapper"
    };

    @Override
    public void postProcessBeanDefinitionRegistry(BeanDefinitionRegistry registry) throws BeansException {
        ClassLoader classLoader = Thread.currentThread().getContextClassLoader();
        for (String className : SRM_MAPPER_CLASS_NAMES) {
            registerMapperProxy(registry, className, classLoader);
        }
    }

    @Override
    public void postProcessBeanFactory(ConfigurableListableBeanFactory beanFactory) throws BeansException {
        // No-op. Bean definitions are registered before regular singleton creation.
    }

    private void registerMapperProxy(BeanDefinitionRegistry registry, String className, ClassLoader classLoader) {
        if (className == null) {
            return;
        }
        try {
            Class<?> mapperType = Class.forName(className, false, classLoader);
            String beanName = Character.toLowerCase(mapperType.getSimpleName().charAt(0)) + mapperType.getSimpleName().substring(1);
            if (registry.containsBeanDefinition(beanName)) {
                return;
            }
            RootBeanDefinition beanDefinition = new RootBeanDefinition(PreviewMapperProxyFactoryBean.class);
            beanDefinition.getConstructorArgumentValues().addGenericArgumentValue(mapperType);
            registry.registerBeanDefinition(beanName, beanDefinition);
        } catch (ClassNotFoundException ignored) {
            // Preview fallback should not fail application startup if a module is absent.
        }
    }

    public static class PreviewMapperProxyFactoryBean implements FactoryBean<Object> {

        private final Class<?> mapperType;

        public PreviewMapperProxyFactoryBean(Class<?> mapperType) {
            this.mapperType = mapperType;
        }

        @Override
        public Object getObject() {
            InvocationHandler handler = (proxy, method, args) -> defaultValue(method.getReturnType());
            return Proxy.newProxyInstance(mapperType.getClassLoader(), new Class<?>[] { mapperType }, handler);
        }

        @Override
        public Class<?> getObjectType() {
            return mapperType;
        }

        private Object defaultValue(Class<?> returnType) {
            if (returnType == Void.TYPE) {
                return null;
            }
            if (returnType == Boolean.TYPE || returnType == Boolean.class) {
                return false;
            }
            if (returnType == Integer.TYPE || returnType == Integer.class) {
                return 0;
            }
            if (returnType == Long.TYPE || returnType == Long.class) {
                return 0L;
            }
            if (returnType == BigDecimal.class) {
                return BigDecimal.ZERO;
            }
            if (returnType == String.class) {
                return "";
            }
            if (returnType == List.class) {
                return List.of();
            }
            if (returnType == Map.class) {
                return Map.of();
            }
            if (returnType == Optional.class) {
                return Optional.empty();
            }
            return null;
        }
    }
}
