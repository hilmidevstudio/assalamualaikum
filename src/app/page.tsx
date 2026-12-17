import { Fragment } from "react";
import Closing from "@/components/Closing";
import EditorialSection from "@/components/EditorialSection";
import Interlude from "@/components/Interlude";
import Opening from "@/components/Opening";
import ReadingExperience from "@/components/ReadingExperience";
import { letter } from "@/content/letter";
import { interludes, sections } from "@/content/sections";

const chapters = sections.map(({ id, no, title }) => ({ id, no, title }));

export default function Page() {
  return (
    <ReadingExperience chapters={chapters}>
      <Opening />
      <main id="letter" tabIndex={-1}>
        {sections.map((meta, i) => (
          <Fragment key={meta.id}>
            <EditorialSection
              meta={meta}
              paragraphs={letter[i].split("\n\n")}
              footer={i === sections.length - 1 ? <Closing /> : undefined}
            />
            {interludes[i] && <Interlude variant={interludes[i]} />}
          </Fragment>
        ))}
      </main>
    </ReadingExperience>
  );
}
