import React, { useState } from "react";
import { usePortfolio } from "../context/PortfolioContext";

const CheckIcon = () => (
  <svg
    className="w-4 h-4 text-primary mr-2 mt-1 flex-shrink-0"
    fill="currentColor"
    viewBox="0 0 20 20"
    aria-hidden="true"
  >
    <path
      fillRule="evenodd"
      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
      clipRule="evenodd"
    />
  </svg>
);

const InstallCommand = ({ command }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard can be unavailable (e.g. insecure context); the command stays selectable.
    }
  };

  return (
    <div className="flex items-center justify-between gap-3 rounded-lg bg-slate-950 px-4 py-3 font-mono text-sm text-emerald-300">
      <code className="truncate">
        <span className="text-slate-500 select-none">$ </span>
        {command}
      </code>
      <button
        type="button"
        onClick={handleCopy}
        className="flex-shrink-0 rounded-md border border-white/15 px-2.5 py-1 text-xs font-semibold text-slate-200 hover:bg-white/10 transition-colors"
      >
        {copied ? "Copied" : "Copy"}
      </button>
    </div>
  );
};

const OpenSourceCard = ({ pkg, index }) => (
  <article
    className="card flex flex-col group hover:-translate-y-1 transition-transform duration-300 animate-slide-up"
    style={{ animationDelay: `${index * 0.1}s` }}
  >
    <div className="flex flex-wrap items-center gap-2 mb-3">
      <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
        PyPI · {pkg.packageName}
      </span>
      <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
        v{pkg.version}
      </span>
      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-700">
        {pkg.license}
      </span>
    </div>

    <h3 className="text-2xl font-bold text-gray-900 group-hover:text-primary transition-colors mb-1">
      {pkg.name}
    </h3>
    <p className="font-semibold text-gray-800 mb-3">{pkg.tagline}</p>
    <p className="text-gray-600 leading-relaxed mb-4">{pkg.description}</p>

    <div className="mb-4">
      <InstallCommand command={pkg.install} />
    </div>

    <div className="flex flex-wrap gap-2 mb-4">
      {pkg.tech.map((tech) => (
        <span key={tech} className="px-3 py-1 bg-blue-50 text-primary rounded-full text-sm font-medium">
          {tech}
        </span>
      ))}
    </div>

    <h4 className="font-semibold text-gray-900 mb-2">Highlights:</h4>
    <ul className="space-y-1 mb-6">
      {pkg.features.map((feature) => (
        <li key={feature} className="flex items-start text-gray-600 text-sm">
          <CheckIcon />
          <span>{feature}</span>
        </li>
      ))}
    </ul>

    <div className="mt-auto flex flex-wrap gap-3">
      <a
        href={pkg.pypi}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 font-semibold text-white hover:opacity-90 transition-opacity"
      >
        View on PyPI
        <span aria-hidden="true">↗</span>
      </a>
      <a
        href={pkg.github}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-800 hover:border-primary hover:text-primary transition-colors"
      >
        GitHub
        <span aria-hidden="true">↗</span>
      </a>
    </div>
  </article>
);

const OpenSource = () => {
  const { openSource } = usePortfolio();

  return (
    <section id="open-source" className="section-container bg-gray-50">
      <h2 className="section-title text-gray-900">
        Open <span className="text-primary">Source</span>
      </h2>
      <p className="max-w-3xl mx-auto text-center text-gray-600 mb-10">
        Python tools I build and maintain for testing LLM applications: deterministic, offline,
        and free to run in CI. Both are used in production by NetFinMantra's evaluation pipeline.
      </p>

      <div className="grid md:grid-cols-2 gap-6">
        {openSource.map((pkg, index) => (
          <OpenSourceCard key={pkg.name} pkg={pkg} index={index} />
        ))}
      </div>
    </section>
  );
};

export default OpenSource;
