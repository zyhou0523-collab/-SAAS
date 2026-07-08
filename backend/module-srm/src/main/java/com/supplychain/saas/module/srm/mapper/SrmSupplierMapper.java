package com.supplychain.saas.module.srm.mapper;

import com.supplychain.saas.module.srm.domain.SrmSupplierAdmissionRecordEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierContactEntity;
import com.supplychain.saas.module.srm.domain.SrmSupplierUserEntity;
import com.supplychain.saas.module.srm.dto.SupplierQualificationDTO;
import com.supplychain.saas.module.srm.dto.SupplierQueryDTO;
import com.supplychain.saas.module.srm.dto.SupplierSaveDTO;
import com.supplychain.saas.module.srm.dto.SupplierUserBindDTO;
import com.supplychain.saas.module.srm.vo.SupplierVO;
import java.util.List;
import org.apache.ibatis.annotations.Insert;
import org.apache.ibatis.annotations.Mapper;
import org.apache.ibatis.annotations.Param;
import org.apache.ibatis.annotations.Select;
import org.apache.ibatis.annotations.Update;

@Mapper
public interface SrmSupplierMapper {

    @Select("""
        select
          p.tenant_id as tenantId,
          p.supplier_id as supplierId,
          m.supplier_code as supplierCode,
          m.supplier_name as supplierName,
          m.supplier_type as supplierType,
          p.admission_status as admissionStatus,
          p.cooperation_status as cooperationStatus,
          p.supplier_category as supplierCategory,
          p.purchase_category as purchaseCategory,
          p.qualification_status as qualificationStatus,
          p.payment_term as paymentTerm,
          p.payment_method as paymentMethod,
          p.cooperation_scope as cooperationScope,
          p.risk_level as riskLevel,
          p.status,
          p.remark
        from srm_supplier_profile p
        left join mdm_supplier m on m.tenant_id = p.tenant_id and m.supplier_id = p.supplier_id and m.del_flag = '0'
        where p.tenant_id = #{query.tenantId}
          and p.del_flag = '0'
          and (
            coalesce(#{query.supplierScoped}, false) = false
            or exists (
              select 1
              from srm_supplier_user su
              where su.tenant_id = p.tenant_id
                and su.supplier_id = p.supplier_id
                and su.user_id = #{query.userId}
                and su.status = 'ENABLED'
                and su.del_flag = '0'
            )
          )
          and (#{query.supplierId} is null or p.supplier_id = #{query.supplierId})
          and (#{query.admissionStatus} is null or p.admission_status = #{query.admissionStatus})
          and (#{query.qualificationStatus} is null or p.qualification_status = #{query.qualificationStatus})
          and (#{query.riskLevel} is null or p.risk_level = #{query.riskLevel})
          and (
            #{query.keyword} is null
            or m.supplier_code like concat('%', #{query.keyword}, '%')
            or m.supplier_name like concat('%', #{query.keyword}, '%')
            or p.purchase_category like concat('%', #{query.keyword}, '%')
          )
        order by p.update_time desc, p.profile_id desc
        """)
    List<SupplierVO> selectList(@Param("query") SupplierQueryDTO query);

    @Select("""
        select
          p.tenant_id as tenantId,
          p.supplier_id as supplierId,
          m.supplier_code as supplierCode,
          m.supplier_name as supplierName,
          m.supplier_type as supplierType,
          p.admission_status as admissionStatus,
          p.cooperation_status as cooperationStatus,
          p.supplier_category as supplierCategory,
          p.purchase_category as purchaseCategory,
          p.qualification_status as qualificationStatus,
          p.payment_term as paymentTerm,
          p.payment_method as paymentMethod,
          p.cooperation_scope as cooperationScope,
          p.risk_level as riskLevel,
          p.status,
          p.remark
        from srm_supplier_profile p
        left join mdm_supplier m on m.tenant_id = p.tenant_id and m.supplier_id = p.supplier_id and m.del_flag = '0'
        where p.tenant_id = #{query.tenantId}
          and p.del_flag = '0'
          and (
            coalesce(#{query.supplierScoped}, false) = false
            or exists (
              select 1
              from srm_supplier_user su
              where su.tenant_id = p.tenant_id
                and su.supplier_id = p.supplier_id
                and su.user_id = #{query.userId}
                and su.status = 'ENABLED'
                and su.del_flag = '0'
            )
          )
          and (#{query.supplierId} is null or p.supplier_id = #{query.supplierId})
          and (#{query.admissionStatus} is null or p.admission_status = #{query.admissionStatus})
          and (#{query.qualificationStatus} is null or p.qualification_status = #{query.qualificationStatus})
          and (#{query.riskLevel} is null or p.risk_level = #{query.riskLevel})
          and (
            #{query.keyword} is null
            or m.supplier_code like concat('%', #{query.keyword}, '%')
            or m.supplier_name like concat('%', #{query.keyword}, '%')
            or p.purchase_category like concat('%', #{query.keyword}, '%')
          )
        order by p.update_time desc, p.profile_id desc
        limit #{limit} offset #{offset}
        """)
    List<SupplierVO> selectPage(@Param("query") SupplierQueryDTO query, @Param("offset") int offset, @Param("limit") int limit);

    @Select("""
        select count(1)
        from srm_supplier_profile p
        left join mdm_supplier m on m.tenant_id = p.tenant_id and m.supplier_id = p.supplier_id and m.del_flag = '0'
        where p.tenant_id = #{query.tenantId}
          and p.del_flag = '0'
          and (
            coalesce(#{query.supplierScoped}, false) = false
            or exists (
              select 1
              from srm_supplier_user su
              where su.tenant_id = p.tenant_id
                and su.supplier_id = p.supplier_id
                and su.user_id = #{query.userId}
                and su.status = 'ENABLED'
                and su.del_flag = '0'
            )
          )
          and (#{query.supplierId} is null or p.supplier_id = #{query.supplierId})
          and (#{query.admissionStatus} is null or p.admission_status = #{query.admissionStatus})
          and (#{query.qualificationStatus} is null or p.qualification_status = #{query.qualificationStatus})
          and (#{query.riskLevel} is null or p.risk_level = #{query.riskLevel})
          and (
            #{query.keyword} is null
            or m.supplier_code like concat('%', #{query.keyword}, '%')
            or m.supplier_name like concat('%', #{query.keyword}, '%')
            or p.purchase_category like concat('%', #{query.keyword}, '%')
          )
        """)
    long countList(@Param("query") SupplierQueryDTO query);

    @Select("""
        select
          p.tenant_id as tenantId,
          p.supplier_id as supplierId,
          m.supplier_code as supplierCode,
          m.supplier_name as supplierName,
          m.supplier_type as supplierType,
          p.admission_status as admissionStatus,
          p.cooperation_status as cooperationStatus,
          p.supplier_category as supplierCategory,
          p.purchase_category as purchaseCategory,
          p.qualification_status as qualificationStatus,
          p.payment_term as paymentTerm,
          p.payment_method as paymentMethod,
          p.cooperation_scope as cooperationScope,
          p.risk_level as riskLevel,
          p.status,
          p.remark
        from srm_supplier_profile p
        left join mdm_supplier m on m.tenant_id = p.tenant_id and m.supplier_id = p.supplier_id and m.del_flag = '0'
        where p.tenant_id = #{query.tenantId}
          and p.supplier_id = #{query.supplierId}
          and p.del_flag = '0'
          and (
            coalesce(#{query.supplierScoped}, false) = false
            or exists (
              select 1
              from srm_supplier_user su
              where su.tenant_id = p.tenant_id
                and su.supplier_id = p.supplier_id
                and su.user_id = #{query.userId}
                and su.status = 'ENABLED'
                and su.del_flag = '0'
            )
          )
        limit 1
        """)
    SupplierVO selectDetail(@Param("query") SupplierQueryDTO query);

    @Select("""
        select count(1)
        from srm_supplier_user
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and user_id = #{userId}
          and status = 'ENABLED'
          and del_flag = '0'
        """)
    int countSupplierUserBinding(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId, @Param("userId") String userId);

    @Insert("""
        insert into srm_supplier_profile (
          tenant_id, supplier_id, admission_status, cooperation_status, supplier_category,
          purchase_category, qualification_status, payment_term, payment_method, cooperation_scope,
          risk_level, status, create_by, update_by, remark
        ) values (
          #{tenantId}, #{request.supplierId}, 'DRAFT', 'POTENTIAL', #{request.supplierCategory},
          #{request.purchaseCategory}, coalesce(#{request.qualificationStatus}, 'NOT_UPLOADED'),
          #{request.paymentTerm}, #{request.paymentMethod}, #{request.cooperationScope},
          #{request.riskLevel}, coalesce(#{request.status}, 'ENABLED'), #{operator}, #{operator}, #{request.remark}
        )
        """)
    int insertProfile(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") SupplierSaveDTO request);

    @Update("""
        update srm_supplier_profile
        set supplier_category = #{request.supplierCategory},
            purchase_category = #{request.purchaseCategory},
            qualification_status = coalesce(#{request.qualificationStatus}, qualification_status),
            payment_term = #{request.paymentTerm},
            payment_method = #{request.paymentMethod},
            cooperation_scope = #{request.cooperationScope},
            risk_level = #{request.riskLevel},
            status = coalesce(#{request.status}, status),
            update_by = #{operator},
            update_time = current_timestamp,
            remark = #{request.remark}
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        """)
    int updateProfile(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId, @Param("operator") String operator, @Param("request") SupplierSaveDTO request);

    @Update("""
        update srm_supplier_profile
        set admission_status = #{toStatus},
            cooperation_status = #{cooperationStatus},
            status = #{status},
            update_by = #{operator},
            update_time = current_timestamp
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        """)
    int updateAdmissionStatus(
        @Param("tenantId") String tenantId,
        @Param("supplierId") String supplierId,
        @Param("toStatus") String toStatus,
        @Param("cooperationStatus") String cooperationStatus,
        @Param("status") String status,
        @Param("operator") String operator
    );

    @Insert("""
        insert into srm_supplier_admission_record (
          tenant_id, supplier_id, from_status, to_status, action_type, operator, action_time,
          create_by, update_by, remark
        ) values (
          #{tenantId}, #{supplierId}, #{fromStatus}, #{toStatus}, #{actionType}, #{operator}, current_timestamp,
          #{operator}, #{operator}, #{remark}
        )
        """)
    int insertAdmissionRecord(
        @Param("tenantId") String tenantId,
        @Param("supplierId") String supplierId,
        @Param("fromStatus") String fromStatus,
        @Param("toStatus") String toStatus,
        @Param("actionType") String actionType,
        @Param("operator") String operator,
        @Param("remark") String remark
    );

    @Select("""
        select qualification_id as qualificationId, supplier_id as supplierId, qualification_name as qualificationName,
               qualification_status as qualificationStatus, file_id as fileId, file_name as fileName,
               expire_date as expireDate, remark
        from srm_supplier_qualification
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        order by expire_date asc, qualification_id desc
        """)
    List<SupplierQualificationDTO> selectQualifications(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId);

    @Insert("""
        insert into srm_supplier_qualification (
          tenant_id, supplier_id, qualification_name, qualification_status, file_id, file_name,
          expire_date, create_by, update_by, remark
        ) values (
          #{tenantId}, #{request.supplierId}, #{request.qualificationName}, #{request.qualificationStatus},
          #{request.fileId}, #{request.fileName}, #{request.expireDate}, #{operator}, #{operator}, #{request.remark}
        )
        """)
    int insertQualification(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") SupplierQualificationDTO request);

    @Select("""
        select contact_id as contactId, tenant_id as tenantId, supplier_id as supplierId, contact_name as contactName,
               position, contact_phone as contactPhone, contact_email as contactEmail, primary_flag as primaryFlag,
               status, create_by as createBy, create_time as createTime, update_by as updateBy,
               update_time as updateTime, del_flag as delFlag, remark
        from srm_supplier_contact
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        order by primary_flag desc, contact_id desc
        """)
    List<SrmSupplierContactEntity> selectContacts(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId);

    @Insert("""
        insert into srm_supplier_contact (
          tenant_id, supplier_id, contact_name, position, contact_phone, contact_email,
          primary_flag, status, create_by, update_by, remark
        ) values (
          #{tenantId}, #{request.supplierId}, #{request.contactName}, #{request.position},
          #{request.contactPhone}, #{request.contactEmail}, #{request.primaryFlag},
          coalesce(#{request.status}, 'ENABLED'), #{operator}, #{operator}, #{request.remark}
        )
        """)
    int insertContact(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") SrmSupplierContactEntity request);

    @Select("""
        select bind_id as bindId, tenant_id as tenantId, supplier_id as supplierId, user_id as userId,
               username, status, bind_time as bindTime, create_by as createBy, create_time as createTime,
               update_by as updateBy, update_time as updateTime, del_flag as delFlag, remark
        from srm_supplier_user
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        order by bind_time desc, bind_id desc
        """)
    List<SrmSupplierUserEntity> selectUsers(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId);

    @Insert("""
        insert into srm_supplier_user (
          tenant_id, supplier_id, user_id, username, status, bind_time, create_by, update_by, remark
        ) values (
          #{tenantId}, #{request.supplierId}, #{request.userId}, #{request.username},
          coalesce(#{request.status}, 'ENABLED'), current_timestamp, #{operator}, #{operator}, #{request.remark}
        )
        """)
    int insertSupplierUser(@Param("tenantId") String tenantId, @Param("operator") String operator, @Param("request") SupplierUserBindDTO request);

    @Select("""
        select record_id as recordId, tenant_id as tenantId, supplier_id as supplierId, from_status as fromStatus,
               to_status as toStatus, action_type as actionType, operator, action_time as actionTime,
               create_by as createBy, create_time as createTime, update_by as updateBy,
               update_time as updateTime, del_flag as delFlag, remark
        from srm_supplier_admission_record
        where tenant_id = #{tenantId}
          and supplier_id = #{supplierId}
          and del_flag = '0'
        order by action_time desc, record_id desc
        """)
    List<SrmSupplierAdmissionRecordEntity> selectAdmissionRecords(@Param("tenantId") String tenantId, @Param("supplierId") String supplierId);
}
