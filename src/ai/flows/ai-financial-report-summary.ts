'use server';
/**
 * @fileOverview This file provides an AI-powered financial report summarization tool.
 *
 * - summarizeFinancialReport - A function that generates a summary of financial reports.
 * - FinancialReportInput - The input type for the summarizeFinancialReport function.
 * - FinancialReportOutput - The return type for the summarizeFinancialReport function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FinancialReportInputSchema = z.object({
  reportType: z.enum(['weekly', 'monthly']).describe('The type of financial report (weekly or monthly).'),
  startDate: z.string().describe('Start date of the financial report (e.g., YYYY-MM-DD).'),
  endDate: z.string().describe('End date of the financial report (e.g., YYYY-MM-DD).'),
  totalRevenue: z.number().describe('Total revenue for the period.'),
  totalExpenses: z.number().describe('Total operational expenses for the period.'),
  grossProfit: z.number().describe('Gross profit for the period.'),
  netProfit: z.number().describe('Net profit for the period.'),
  costOfGoodsSold: z.number().optional().describe('Cost of goods sold for the period.'),
  taxableIncome: z.number().optional().describe('Estimated taxable income for the period.'),
});
export type FinancialReportInput = z.infer<typeof FinancialReportInputSchema>;

const FinancialReportOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the financial report, highlighting key revenue, expense, and profit insights.'),
});
export type FinancialReportOutput = z.infer<typeof FinancialReportOutputSchema>;

export async function summarizeFinancialReport(input: FinancialReportInput): Promise<FinancialReportOutput> {
  return financialReportSummaryFlow(input);
}

const financialReportPrompt = ai.definePrompt({
  name: 'financialReportSummaryPrompt',
  input: {schema: FinancialReportInputSchema},
  output: {schema: FinancialReportOutputSchema},
  prompt: `You are an expert financial analyst for a supermarket. Your task is to provide a concise summary of the given financial report, highlighting key revenue, expense, and profit insights, and giving an overall assessment of the supermarket's financial performance for the period.

Financial Report Details:
Report Type: {{{reportType}}}
Period: from {{{startDate}}} to {{{endDate}}}
Total Revenue: \${{totalRevenue}}
Total Expenses: \${{totalExpenses}}
Gross Profit: \${{grossProfit}}
Net Profit: \${{netProfit}}
{{#if costOfGoodsSold}}Cost of Goods Sold: \${{costOfGoodsSold}}{{/if}}
{{#if taxableIncome}}Estimated Taxable Income: \${{taxableIncome}}{{/if}}

Provide your summary in a clear, easy-to-understand paragraph. Focus on actionable insights and performance indicators. The summary should be concise and around 2-3 sentences long.`,
});

const financialReportSummaryFlow = ai.defineFlow(
  {
    name: 'financialReportSummaryFlow',
    inputSchema: FinancialReportInputSchema,
    outputSchema: FinancialReportOutputSchema,
  },
  async input => {
    const {output} = await financialReportPrompt(input);
    return output!;
  }
);
