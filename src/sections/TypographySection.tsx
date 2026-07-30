import { ComponentCard } from '@/components/ComponentCard'
import { SectionShell } from '@/components/SectionShell'
import {
  CitationFootnoteTypography,
  EditorialDiffTypography,
  LegalClauseTypography,
  LongFormReadingTypography,
  MixedScriptTechnicalTypography,
  NumericUnitTypography,
  PageTitleHierarchy,
  ProgressiveTextDisclosure,
} from '@/sections/typography/TypographyPatterns'
import {
  CITATION_CODE_EXAMPLE,
  CITATION_PROMPT,
  DISCLOSURE_CODE_EXAMPLE,
  DISCLOSURE_PROMPT,
  EDITORIAL_DIFF_CODE_EXAMPLE,
  EDITORIAL_DIFF_PROMPT,
  LEGAL_CODE_EXAMPLE,
  LEGAL_PROMPT,
  LONG_FORM_CODE_EXAMPLE,
  LONG_FORM_PROMPT,
  MIXED_SCRIPT_CODE_EXAMPLE,
  MIXED_SCRIPT_PROMPT,
  NUMERIC_CODE_EXAMPLE,
  NUMERIC_PROMPT,
  PAGE_TITLE_CODE_EXAMPLE,
  PAGE_TITLE_PROMPT,
} from '@/lib/typography-learning'

export function TypographySection() {
  return (
    <SectionShell
      id="typography"
      title="文字排版"
      titleEn="Typography & Reading"
      desc="从字号选择进入真实阅读任务：学习中文标题、长文、数字、引用、条款、修订与技术混排的语义和节奏。"
      accent="bg-sky-500"
      badgeBg="bg-sky-600 text-white"
    >
      <ComponentCard
        zh="页面标题与语义层级"
        en="Page Title Hierarchy"
        className="md:col-span-2 xl:col-span-2"
        vertical
        codeExample={PAGE_TITLE_CODE_EXAMPLE}
        aiPrompt={PAGE_TITLE_PROMPT}
      >
        <PageTitleHierarchy />
      </ComponentCard>

      <ComponentCard
        zh="数值、金额与单位"
        en="Numeric and Unit Typography"
        className="md:col-span-2 xl:col-span-1"
        vertical
        codeExample={NUMERIC_CODE_EXAMPLE}
        aiPrompt={NUMERIC_PROMPT}
      >
        <NumericUnitTypography />
      </ComponentCard>

      <ComponentCard
        zh="中文长文阅读"
        en="Long-form Reading Typography"
        className="md:col-span-2 xl:col-span-2"
        vertical
        codeExample={LONG_FORM_CODE_EXAMPLE}
        aiPrompt={LONG_FORM_PROMPT}
      >
        <LongFormReadingTypography />
      </ComponentCard>

      <ComponentCard
        zh="多行省略与渐进展开"
        en="Progressive Text Disclosure"
        className="md:col-span-2 xl:col-span-1"
        vertical
        codeExample={DISCLOSURE_CODE_EXAMPLE}
        aiPrompt={DISCLOSURE_PROMPT}
      >
        <ProgressiveTextDisclosure />
      </ComponentCard>

      <ComponentCard
        zh="引用、脚注与来源"
        en="Citation and Footnote Typography"
        className="md:col-span-2 xl:col-span-1"
        vertical
        codeExample={CITATION_CODE_EXAMPLE}
        aiPrompt={CITATION_PROMPT}
      >
        <CitationFootnoteTypography />
      </ComponentCard>

      <ComponentCard
        zh="中英数字代码混排"
        en="Mixed-script Technical Typography"
        className="md:col-span-2"
        vertical
        codeExample={MIXED_SCRIPT_CODE_EXAMPLE}
        aiPrompt={MIXED_SCRIPT_PROMPT}
      >
        <MixedScriptTechnicalTypography />
      </ComponentCard>

      <ComponentCard
        zh="法规与协议条款"
        en="Legal Clause Typography"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={LEGAL_CODE_EXAMPLE}
        aiPrompt={LEGAL_PROMPT}
      >
        <LegalClauseTypography />
      </ComponentCard>

      <ComponentCard
        zh="原文与修订差异"
        en="Editorial Diff Typography"
        className="md:col-span-2 xl:col-span-3"
        vertical
        codeExample={EDITORIAL_DIFF_CODE_EXAMPLE}
        aiPrompt={EDITORIAL_DIFF_PROMPT}
      >
        <EditorialDiffTypography />
      </ComponentCard>
    </SectionShell>
  )
}
