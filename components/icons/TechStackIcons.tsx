import React from 'react';

const iconProps = {
  style: { width: '100%', height: '100%' },
  fill: "none",
  stroke: "currentColor",
  strokeWidth: "2",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const JenkinsIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 12m-10 0a10 10 0 1 0 20 0a10 10 0 1 0-20 0"/><path d="M12 12m-1 0a1 1 0 1 0 2 0a1 1 0 1 0-2 0"/><path d="M12 2v2"/><path d="M12 20v2"/></svg>
);
export const GithubActionsIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0"/><path d="M12 2v2m0 16v2m8-10h-2m-14 0H2"/></svg>
);
export const AnsibleIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2l9 4.9V17L12 22l-9-5V6.9L12 2z"/><path d="M12 22V12"/><path d="M21 17l-9-5"/><path d="M3 17l9-5"/><path d="M21 6.9l-9 5"/><path d="M3 6.9l9 5"/></svg>
);
export const AwsCodebuildIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M3.27 6.96L12 12.01l8.73-5.05"/><path d="M12 22.08V12"/></svg>
);
export const DockerIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M22 17a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10z"/><path d="M8 12H4m10 0H9m5 0h2m-1 4H9m-5-4V7"/></svg>
);
export const KubernetesIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2l9 4.9V17L12 22l-9-5V6.9L12 2z"/><path d="M12 12l9-5"/><path d="M12 12l-9-5"/><path d="M12 12v10"/><path d="M12 12L3 17"/><path d="M12 12l9 5"/></svg>
);
export const AwsEksIcon: React.FC = () => (
    <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2l9 4.9V17L12 22l-9-5V6.9L12 2zM12 12l9-5M12 12l-9-5M12 12v10M12 12L3 17M12 12l9 5M2 6.9l10 5.1L22 6.9"/></svg>
);
export const TerraformIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12.22 2h-4.44L4 6v4.44l3.78 3.78h4.44L16 10.44V6zM15.56 12.22l-3.78 3.78h4.44L20 12.22v-4.44z"/></svg>
);
export const AwsCloudformationIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
);
export const PrometheusIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M12 7v5l3 3"/><path d="M12 12H7"/></svg>
);
export const NewRelicIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 20.9l-7.4-7.4c-1-1-1.6-2.3-1.6-3.7 0-3.3 2.7-6 6-6 1.4 0 2.7.5 3.7 1.3 1-.8 2.3-1.3 3.7-1.3 3.3 0 6 2.7 6 6 0 1.4-.6 2.7-1.6 3.7L12 20.9z"/></svg>
);
export const SonarqubeIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-2.76 0-5 2.24-5 5s2.24 5 5 5 5-2.24 5-5-2.24-5-5-5z"/></svg>
);
export const GitIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/><path d="M16 16l-4-4 4-4"/><path d="M8 12h4"/></svg>
);
export const GithubIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" strokeWidth="0" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.69c-2.78.6-3.37-1.34-3.37-1.34-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48C19.13 20.17 22 16.42 22 12c0-5.52-4.48-10-10-10z"/></svg>
);
export const BitbucketIcon: React.FC = () => (
  <svg viewBox="0 0 24 24" {...iconProps}><path d="M22 12l-3.4 3.4-1.6-1.6L19 12l-2-2-1.6 1.6L12 8.2l-3.4 3.4L10.2 14 12 15.8l-3.4 3.4L2 12l6.8-6.8L12 2l10 10z"/></svg>
);
