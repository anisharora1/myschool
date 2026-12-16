import React from 'react';
import { FaCalendarAlt, FaClipboardList, FaFileAlt, FaRupeeSign, FaPhoneAlt, FaWhatsapp } from 'react-icons/fa';
import Section from '../components/Section';
import SectionHeading from '../components/SectionHeading';
import Card from '../components/Card';
import Button from '../components/Button';
import AdmissionSteps from '../components/AdmissionSteps';
import FaqAccordion from '../components/FaqAccordion';
import { usePageMeta } from '../hooks/usePageMeta';
import { site } from '../data/site';

const Admissions = () => {
  usePageMeta({
    title: `Admissions ${site.admissions.academicYear} | ${site.name}`,
    description: `Admission steps, class-wise eligibility, document checklist, and FAQs for ${site.grades} at ${site.name}.`,
  });

  const whatsappUrl = `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(
    `Hello, I would like to enquire about admissions (${site.admissions.academicYear}) at ${site.name}.`
  )}`;

  const infoCards = [
    {
      title: 'Classes Offered',
      value: site.admissions.grades,
      subtitle: `${site.medium}-medium curriculum`,
      icon: FaClipboardList,
    },
    {
      title: 'Important Dates',
      value: site.admissions.importantDates,
      subtitle: `Academic session ${site.admissions.academicYear}`,
      icon: FaCalendarAlt,
    },
    {
      title: 'Fee Structure',
      value: site.admissions.feeStructure,
      subtitle: 'Confirm current fee structure with school office',
      icon: FaRupeeSign,
    },
    {
      title: 'Required Documents',
      value: site.admissions.requiredDocuments,
      subtitle: `Age criteria: ${site.admissions.ageCriteria}`,
      icon: FaFileAlt,
    },
  ];

  return (
    <>
      <Section bg="surface">
        <SectionHeading
          as="h1"
          eyebrow={`Admissions ${site.admissions.academicYear}`}
          title={`Admissions at ${site.name}`}
          subtitle={`Welcoming applications from ${site.grades} (${site.medium} medium) at ${site.address.full}.`}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {infoCards.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.title} accentTop className="p-6 sm:p-8 flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-teal-soft text-teal flex items-center justify-center shrink-0">
                  <Icon className="text-xl" aria-hidden="true" />
                </div>
                <div className="space-y-1 min-w-0">
                  <h2 className="font-heading text-xl font-bold text-teal-deep">{item.title}</h2>
                  <p className="text-base font-semibold text-teal break-words">{item.value}</p>
                  <p className="text-sm text-muted">{item.subtitle}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </Section>

      <AdmissionSteps bg="white" showCta={false} />

      {/* Eligibility by Class & Documents */}
      <Section id="eligibility" bg="surface">
        <SectionHeading
          eyebrow="Class-Wise Guide"
          title="Eligibility & Documents"
          subtitle="Please confirm class-specific age criteria and required documents directly with our school office."
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <Card hover={false} className="lg:col-span-2 p-6 sm:p-8">
            <h3 className="font-heading text-xl font-bold text-teal-deep mb-4">
              Eligibility by Class
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-sm sm:text-base">
                <thead>
                  <tr className="border-b-2 border-border text-teal-deep font-heading">
                    <th className="py-3 pr-4">Class</th>
                    <th className="py-3 pr-4">Age Criteria</th>
                    <th className="py-3">Details</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {site.admissions.eligibilityByClass.map((row) => (
                    <tr key={row.className}>
                      <td className="py-3 pr-4 font-semibold text-teal-deep">{row.className}</td>
                      <td className="py-3 pr-4 text-muted">{row.ageCriteria}</td>
                      <td className="py-3 text-muted">{row.details}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

          <Card hover={false} accentTop className="p-6 sm:p-8 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <h3 className="font-heading text-xl font-bold text-teal-deep">
                Documents Required
              </h3>
              <p className="text-base font-semibold text-teal">
                {site.admissions.requiredDocuments}
              </p>
              <p className="text-sm text-muted leading-relaxed">
                Exact document requirements depend on the class applied for (new admission or
                transfer). Please check with our office before visiting.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <Button variant="primary" size="md" to="/contact">
                Send Admission Enquiry
              </Button>
              <Button variant="secondary" size="md" href={`tel:${site.phone}`}>
                <FaPhoneAlt aria-hidden="true" />
                <span>Call {site.phoneDisplay}</span>
              </Button>
              <Button variant="accent" size="md" href={whatsappUrl} target="_blank">
                <FaWhatsapp className="text-lg" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      <FaqAccordion bg="white" />
    </>
  );
};

export default Admissions;
