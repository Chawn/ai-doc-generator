import { z } from 'zod';

export const CompanyRegistrationSchema = z.object({
	title: z.string().describe('The official title of the document'),
	companyName: z.string().describe('Name of the company to be registered'),
	registrationNumber: z
		.string()
		.optional()
		.describe('Placeholder or actual registration number'),
	date: z.string().describe('Date of registration'),
	objectives: z.array(z.string()).describe('List of company objectives'),
	capital: z.number().describe('Registered capital amount'),
	directors: z.array(z.string()).describe('List of directors'),
	shareholders: z
		.array(
			z.object({
				name: z.string(),
				shares: z.number(),
			})
		)
		.describe('List of shareholders'),
	officeAddress: z.string().describe('Registered office address'),
	legalNotes: z.string().describe('Summary of legal compliance per Civil Code'),
});

export type CompanyRegistration = z.infer<typeof CompanyRegistrationSchema>;

// Factory License Schema
export const FactoryLicenseSchema = z.object({
	title: z.string().describe('Document title'),
	factoryName: z.string().describe('Name of the factory'),
	licenseNumber: z
		.string()
		.optional()
		.describe('License number (pending or issued)'),
	productType: z.string().describe('Type of product manufactured'),
	location: z.string().describe('Factory location/address'),
	area: z.number().describe('Total factory area in square meters'),
	machineryPower: z.number().describe('Total machinery horsepower'),
	workerCount: z.number().describe('Number of workers'),
	environmentalCompliance: z
		.string()
		.describe('Environmental impact assessment status'),
	safetyMeasures: z.array(z.string()).describe('Safety measures implemented'),
	requiredPermits: z.array(z.string()).describe('List of required permits'),
	estimatedFees: z.number().describe('Total estimated fees in THB'),
	legalNotes: z.string().describe('Legal compliance notes'),
});

export type FactoryLicense = z.infer<typeof FactoryLicenseSchema>;
