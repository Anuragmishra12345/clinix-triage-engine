package com.anurag.clinix.service;

import com.anurag.clinix.model.MedicalCase;
import com.openhtmltopdf.pdfboxout.PdfRendererBuilder;
import org.springframework.stereotype.Service;
import java.io.OutputStream;

@Service
public class PdfReportService {

    public void generatePdf(MedicalCase medicalCase, OutputStream outputStream) throws Exception {
        String html = generateReportHtml(medicalCase);

        PdfRendererBuilder builder = new PdfRendererBuilder();
        builder.useFastMode();
        builder.withHtmlContent(html, "/");
        builder.toStream(outputStream);
        builder.run();
    }

    private String generateReportHtml(MedicalCase medicalCase) {
        int consultationFee = calculateConsultationFee(medicalCase.getTargetDepartment());

        return String.format("""
        <html>
        <head>
            <style>
                body { font-family: 'Times New Roman', serif; padding: 40px; color: #333; }
                .header { text-align: center; border-bottom: 3px solid #2563eb; padding-bottom: 20px; }
                .logo-name { font-size: 32px; font-weight: bold; color: #2563eb; }
                .info-box { margin: 30px 0; border: 1px solid #ddd; padding: 20px; background: #fdfdfd; }
                .footer { margin-top: 60px; text-align: right; border-top: 1px solid #333; padding-top: 10px; }
            </style>
        </head>
        <body>
            <div class="header">
                <div class="logo-name">PRIME LIFE SPECIALTY HOSPITAL</div>
                <p>Official Medical Consultation Report | Case #%s</p>
            </div>
            <div class="info-box">
                <p><strong>Patient Name:</strong> %s</p>
                <p><strong>Department:</strong> %s</p>
                <p><strong>Clinical Notes:</strong> %s</p>
            </div>
            <h3>Pharmacological Prescription</h3>
            <p style="background: #f1f5f9; padding: 15px; border-radius: 5px;">%s</p>
            
            <div style="page-break-before: always; padding-top: 20px;">
                <h3 style="border-bottom: 2px solid #2563eb; padding-bottom: 5px; color: #1e293b;">PRIME LIFE OFFICIAL INVOICE</h3>
                <table style="width: 100%; border-collapse: collapse; margin-top: 15px;">
                    <tr style="background-color: #f8fafc;">
                        <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: left;">Clinical Service Item</th>
                        <th style="border: 1px solid #cbd5e1; padding: 10px; text-align: right;">Amount (INR)</th>
                    </tr>
                    <tr>
                        <td style="border: 1px solid #cbd5e1; padding: 10px;">Specialist Triage Consultation Fee (%s Unit)</td>
                        <td style="border: 1px solid #cbd5e1; padding: 10px; text-align: right;">%d.00</td>
                    </tr>
                    <tr style="font-weight: bold; background-color: #f1f5f9;">
                        <td style="border: 1px solid #cbd5e1; padding: 10px;">Total Bill Value Owed</td>
                        <td style="border: 1px solid #cbd5e1; padding: 10px; text-align: right;">%d.00</td>
                    </tr>
                </table>
                <p style="font-size: 11px; color: #64748b; margin-top: 15px;">Tax treatment applied under statutory institutional healthcare acts.</p>
            </div>

            <div class="footer">
                <p><strong>Attending Physician:</strong> %s</p>
                <p><em>Digitally Verified Document - Prime Life Records</em></p>
            </div>
        </body>
        </html>
        """,
                medicalCase.getId(),
                medicalCase.getFullName(),
                medicalCase.getTargetDepartment(),
                medicalCase.getClinicalNotes(),
                medicalCase.getPrescription(),
                // Billing variables mapped into the template
                medicalCase.getTargetDepartment(),
                consultationFee,
                consultationFee,
                // Attending physician field (moved down sequentially)
                (medicalCase.getAssignedDoctor() != null ? "Dr. " + medicalCase.getAssignedDoctor().getUser().getFullName() : "Not Applicable")
        );
    }
    private int calculateConsultationFee(String department) {
        if (department == null) return 500; // Base charge
        switch (department.toUpperCase()) {
            case "CARDIOLOGY": return 1500;
            case "NEUROLOGY": return 1800;
            case "PULMONOLOGY": return 1200;
            case "DERMATOLOGY": return 1000;
            case "ORTHOPEDICS": return 1300;
            case "PEDIATRICS": return 800;
            default: return 600;
        }
    }
}