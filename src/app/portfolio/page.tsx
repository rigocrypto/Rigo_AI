import { pages } from "@/data/site";
import { pageMetadata } from "@/lib/metadata";
import { PageIntro } from "@/components/layout/page-intro";
import { Container } from "@/components/ui/container";
import { getProject, portfolioGroups, projects } from "@/data/projects";
import { ProjectCard } from "@/components/projects/project-card";

const content = pages["/portfolio"];
export const metadata = pageMetadata("/portfolio", "Engineering Portfolio", content.description);

export default function Page() {
  return <>
    <PageIntro content={content} />
    <section className="page-content">
      <Container>
        <p className="lead" style={{ marginBottom: "32px" }}>
          {projects.length} portfolio entries, spanning engineering work, prototypes, research and planned ventures. RealSona is the proposed shared agent infrastructure; not all integrations or products are live.
        </p>
        {portfolioGroups.map((group, index) => (
          <section key={group.title} aria-labelledby={"portfolio-group-" + index} style={{ marginBottom: "48px" }}>
            <h2 id={"portfolio-group-" + index} style={{ marginBottom: "20px" }}>{group.title}</h2>
            <div className="project-grid">
              {group.ids.map((id) => <ProjectCard key={id} project={getProject(id)} detail />)}
            </div>
          </section>
        ))}
      </Container>
    </section>
  </>;
}
