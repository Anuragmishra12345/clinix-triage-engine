package com.anurag.clinix.repository;

import com.anurag.clinix.model.CaseState;
import com.anurag.clinix.model.MedicalCase;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MedicalCaseRepository extends JpaRepository<MedicalCase,Long> {
    List<MedicalCase> findByTargetDepartmentAndStatusOrderBySeverityScoreDesc(String department, CaseState status);
    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("SELECT mc FROM MedicalCase mc WHERE mc.id = :id")
    Optional<MedicalCase> findByIdWithPessimisticLock(@Param("id") Long id);
}
