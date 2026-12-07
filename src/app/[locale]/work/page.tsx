import { getLocale } from "next-intl/server";
import { Text } from "@once-ui-system/core";
import { Column, Heading, Meta, Schema } from "@once-ui-system/core";
import { baseURL, about, person, work } from "@/resources";
import { Projects } from "@/components/work/Projects";
import { PAGE_DESCRIPTIONS, withAlternates } from "@/utils/seo";

export const revalidate = 0;

export async function generateMetadata() {
  const locale = await getLocale();
  return withAlternates(
    Meta.generate({
      title: work.title,
      description: PAGE_DESCRIPTIONS.work[locale === "en" ? "en" : "ko"],
      baseURL: baseURL,
      image: "/api/og/generate?title=" + encodeURIComponent(work.title),
      path: work.path,
    }),
    work.path,
    locale,
  );
}

export default async function Work() {
  const locale = await getLocale();
  const isEn = locale === "en";

  return (
    <Column maxWidth="m" paddingTop="24">
      <Schema
        as="webPage"
        baseURL={baseURL}
        path={work.path}
        title={work.title}
        description={work.description}
        image={"/api/og/generate?title=" + encodeURIComponent(work.title)}
        author={{
          name: person.name,
          url: baseURL + about.path,
          image: baseURL + person.avatar,
        }}
      />
      <Heading marginBottom="l" variant="heading-strong-xl" align="center">
        {work.title}
      </Heading>
      <Column fillWidth gap="l">
        <Column gap="xs" paddingX="l">
          <Heading as="h2" variant="heading-strong-xl">
            {isEn ? "Professional Projects" : "실무 프로젝트"}
          </Heading>
          <Text variant="body-default-s" onBackground="neutral-weak">
            {isEn
              ? "Selected projects delivered as part of my professional engineering work."
              : "실제 서비스 개발과 운영 과정에서 담당한 프로젝트입니다."}
          </Text>
        </Column>
        <Projects category="professional" />
      </Column>
      <Column fillWidth gap="l" marginTop="32">
        <Column gap="xs" paddingX="l">
          <Heading as="h2" variant="heading-strong-xl">
            {isEn ? "Personal Projects" : "개인 프로젝트"}
          </Heading>
          <Text variant="body-default-s" onBackground="neutral-weak">
            {isEn
              ? "Independent projects exploring product ideas, automation, and applied engineering."
              : "개인적인 관심과 문제 해결을 바탕으로 기획하고 개발한 프로젝트입니다."}
          </Text>
        </Column>
        <Projects category="personal" />
      </Column>
    </Column>
  );
}
