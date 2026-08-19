package com.anurag.clinix.service;

import com.anurag.clinix.model.MedicalCase;
import jakarta.mail.internet.MimeMessage;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.core.io.ByteArrayResource; // 🌟 ADD THIS
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.mail.javamail.MimeMessageHelper;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;
import java.io.ByteArrayOutputStream; // 🌟 ADD THIS

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private PdfReportService pdfReportService; // 🌟 Inject your PDF service

    @Async
    public void sendStatusUpdateEmail(String toEmail, MedicalCase medicalCase, String currentStatus) {
        try {
            MimeMessage message = mailSender.createMimeMessage();
            MimeMessageHelper helper = new MimeMessageHelper(message, true, "UTF-8");

            helper.setFrom("stack2025123@gmail.com");
            helper.setTo(toEmail);
            helper.setSubject("Clinix Notification: Case #" + medicalCase.getId() + " - " + currentStatus);

            // 🌟 THIS IS YOUR ORIGINAL FULL DESIGN
            String htmlContent = String.format("""
                <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e2e8f0; border-radius: 16px; overflow: hidden; background-color: #ffffff;">
                    <div style="background-color: #2563eb; padding: 30px; text-align: center; color: #ffffff;">
                        <h1 style="margin: 0; font-size: 24px;">CLINIX WELLBEING</h1>
                        <p style="margin: 8px 0 0; opacity: 0.9; font-size: 14px;">Professional Triage Management</p>
                    </div>
                    <div style="padding: 30px;">
                        <h2 style="color: #1e293b; margin-top: 0;">Case Status Update</h2>
                        <p style="color: #475569; line-height: 1.6;">Dear Patient, we are writing to provide an update on your medical consultation request.</p>
                        
                        <div style="background-color: #f8fafc; border-radius: 12px; padding: 20px; margin: 25px 0; border: 1px solid #f1f5f9;">
                            <p style="margin: 0 0 10px 0;"><strong>Case Reference:</strong> #%s</p>
                            <p style="margin: 0 0 10px 0;"><strong>Current Status:</strong> <span style="color: #2563eb; font-weight: bold;">%s</span></p>
                            <p style="margin: 0 0 10px 0;"><strong>Department:</strong> %s</p>
                            <p style="margin: 0;"><strong>Assigned Physician:</strong> %s</p>
                        </div>
                        
                        <div style="text-align: center; margin-top: 30px;">
                            <a href="http://localhost:5173/patient" style="background-color: #2563eb; color: #ffffff; padding: 14px 28px; text-decoration: none; border-radius: 8px; font-weight: bold; display: inline-block;">View Live Dashboard</a>
                        </div>
                    </div>
                    <div style="background-color: #f1f5f9; padding: 20px; text-align: center; font-size: 11px; color: #64748b;">
                        &copy; 2026 Clinix Healthcare Systems. All rights reserved.<br>
                        This is an automated notification. Please do not reply to this email.
                    </div>
                </div>
                """,
                    medicalCase.getMaskedGovIdNumber(),
                    currentStatus,
                    medicalCase.getTargetDepartment(),
                    (medicalCase.getAssignedDoctor() != null ? "Dr. " + medicalCase.getAssignedDoctor().getUser().getFullName() : "Pending Assignment")
            );

            helper.setText(htmlContent, true);

            // 🌟 ONLY ATTACH IF COMPLETED
            if ("COMPLETED".equalsIgnoreCase(currentStatus)) {
                ByteArrayOutputStream outputStream = new ByteArrayOutputStream();
                pdfReportService.generatePdf(medicalCase, outputStream);
                helper.addAttachment("PrimeLife_Report_" + medicalCase.getId() + ".pdf",
                        new ByteArrayResource(outputStream.toByteArray()));
            }

            mailSender.send(message);

        } catch (Exception e) {
            System.err.println("EMAIL FAILED: " + e.getMessage());
        }
    }
}