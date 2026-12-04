import { Link } from "../Link";
import { Text } from "../Text";
import "./Footer.css";

export interface FooterProps {
  title: string;
  topics: string[];
  destinations: { name: string; description: string }[];
  groups: { title: string; labels: string[] }[];
  copyright: string;
  legal: string[];
}

export function Footer({ title, topics, destinations, groups, copyright, legal }: FooterProps) {
  return (
    <footer className="ds-footer" data-testid="ds-footer">
      <Text as="h2" variant="stayHeading">{title}</Text>
      <ul className="ds-footer__topics" aria-label="Inspiration topics">
        {topics.map(topic => <li key={topic}>{topic}</li>)}
      </ul>
      <ul className="ds-footer__destinations" aria-label="Destinations">
        {destinations.map(({ name, description }) => (
          <li key={name}><Text variant="kitLabel">{name}</Text><Text variant="kitBody" tone="secondary">{description}</Text></li>
        ))}
        <li><Text variant="kitLabel">Show more</Text></li>
      </ul>
      <div className="ds-footer__groups">
        {groups.map(group => (
          <section key={group.title}>
            <Text as="h3" variant="kitLabel">{group.title}</Text>
            <ul>{group.labels.map(label => <li key={label}><Link variant="footer">{label}</Link></li>)}</ul>
          </section>
        ))}
      </div>
      <div className="ds-footer__legal"><Text variant="kitBody">{copyright}</Text>
        <ul>{legal.map(label => <li key={label}><Link variant="footer">{label}</Link></li>)}</ul>
      </div>
    </footer>
  );
}
