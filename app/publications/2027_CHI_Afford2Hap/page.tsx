"use client";

import Link from "next/link";
import { useState } from "react";
import { Copy, Check, ArrowLeft, ExternalLink, PlayCircle, Github } from "lucide-react";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/AnimatedSection";

const paper = {
  title: "Afford2Hap: Generating Multimodal Haptic Feedback from Object Affordances for VR Interactions",
  authors: [
    { name: "Hyeseong Jin", affil: "1", note: "*" },
    { name: "Jaehyeong Hwang", affil: "1", note: "*", url: "https://jaehyeonghwang.github.io/" },
    { name: "Chaeyong Park", affil: "1", note: "", url: "https://chaeyongpark.github.io/" },
  ],
  affiliations: [{ id: "1", name: "Korea University" }],
  venueShort: "ACM CHI 2027",
  year: 2027,
  // Restore the Paper link once the paper is online:
  // doi: "https://doi.org/10.1145/3856830.3876181",
  demo: "/publications/2027_CHI_Afford2Hap/demo/",
  github: "https://github.com/kuaxislab/afford2hap",
  abstract: `While automated haptic authoring has progressed, existing methods remain largely confined to vibrotactile feedback. However, realistic virtual reality (VR) interactions require multimodal sensations combining vibration, impact, airflow, and thermal feedback. To reduce the effort of authoring such feedback, we introduce Afford2Hap, a framework that automatically generates multimodal haptic effects from object–affordance pairs. First, we establish an interaction affordance taxonomy for VR handheld objects and conduct a user study (N = 80) to construct a personalized predictive model mapping object–affordance inputs to expected multimodal haptic configurations. Second, a follow-up experiment investigates perceptual mismatches arising during physical rendering, from which we formulate refinement rules to correct recurring ones. Finally, in a VR user study, Afford2Hap was rated higher than vibration-only and unpersonalized, unrefined multimodal baselines. Our work demonstrates a practical foundation for multimodal haptic authoring based on object–affordance pairs, toward scalable, high-fidelity tactile rendering in VR.`,
};

const contributions = [
  "An object–affordance (O, A) representation and a taxonomy of 66 handheld affordances, making the object–action pair the basic unit for multimodal haptic generation",
  "A dataset of user expectations for vibration, impact, airflow, and thermal feedback (N = 80, 434 pairs, 6,944 evaluations), and a model that predicts and personalizes multimodal configurations from it",
  "An end-to-end VR pipeline that renders the generated configurations on a four-modality handheld controller, refined by eight empirically derived rules",
  "A VR study (N = 18) showing that Afford2Hap outperforms both vibration-only and unpersonalized multimodal baselines, because it selects the right modalities rather than adding more",
];

const pipeline = [
  { step: "A", title: "Affordance Analysis", desc: "A vision-language model reads each virtual object's appearance and metadata, then extracts the actions it supports from the taxonomy, producing (O, A) pairs.", color: "teal" },
  { step: "B", title: "Configuration Prediction", desc: "A dual-branch model predicts whether vibration, impact, airflow, and thermal feedback should be ON for each pair, personalized with the user's calibration responses.", color: "coral" },
  { step: "C", title: "Multimodal Rendering", desc: "Rule-based refinement fixes recurring mismatches, and the final configuration is rendered through the multimodal handheld controller during interaction.", color: "gold" },
];

const modalities = [
  { name: "Vibration", device: "Voice-coil actuator (HapCoil-One)", desc: "Wide-bandwidth vibration delivered directly to the palm; waveforms synthesized by HapticGen." },
  { name: "Impact", device: "Digital Haptic Actuator (DHA)", desc: "Brief impulses up to 12 G, aligned with vibration envelope peaks for collisions and strikes." },
  { name: "Airflow", device: "Miniature BLDC fan", desc: "Wind across the back of the hand for swinging and air-producing objects such as hair dryers." },
  { name: "Thermal", device: "Peltier module (20 × 20 mm)", desc: "Active heating and cooling, with intensity set to each user's comfort level." },
];

const exp1Keys = [
  { label: "Multimodal is common", value: "49.8% of evaluations requested two or more modalities; on average, 1.58 modalities per (O, A) pair" },
  { label: "Action matters, not only the object", value: "the same affordance changed with the object: turning on a toothbrush meant vibration, a fan meant airflow and cooling, a lighter meant heat" },
  { label: "Individuals differ", value: "per-person averages ranged from 0.43 to 2.77 modalities, and majority votes matched an individual's full four-modality choice only 30.7% of the time" },
];

const predStats = [
  { value: "84.1%", label: "Personalized Accuracy", sub: "PM40, with 40 calibration responses" },
  { value: "+11.1 pp", label: "Calibration Gain", sub: "Over the uncalibrated model (73.1%)" },
  { value: "79.7%", label: "Unseen Objects", sub: "Leave-one-object-out evaluation" },
  { value: "< 10 min", label: "Calibration Time", sub: "Runs locally, no external LLM API" },
];

const exp2Keys = [
  { label: "Accepted as-is", value: "61.9% of trials kept the full four-modality configuration; each single modality was kept in 87–93% of trials" },
  { label: "Edits were small", value: "85.6% of modified trials changed only one modality, raising Harmony from 66 to 86 (p < .001)" },
  { label: "Eight refinement rules", value: "operation state (e.g., no heat when merely holding a lighter), affordance consensus, explicit hot/cold/water cues, and a vibration fallback" },
];

const conditions = [
  { id: "HapticGen", title: "Vibration only", desc: "The same expert-selected HapticGen waveform for each pair, with impact, airflow, and thermal disabled.", color: "coral" },
  { id: "Base", title: "Afford2Hap-Base", desc: "Multimodal configurations from the population-level model (PM0), without calibration or refinement.", color: "gold" },
  { id: "Full", title: "Afford2Hap-Full", desc: "Personalized prediction (PM40) combined with the eight refinement rules from Exp. 2.", color: "teal" },
];

const exp3Keys = [
  { label: "Full wins on every measure", value: "Afford2Hap-Full beat both HapticGen and Afford2Hap-Base on Harmony, Preference, Realism, and Enjoyment (all p < .01)" },
  { label: "More channels is not better", value: "Base did not outperform vibration-only; Full activated about as many modalities as Base (74.9 vs. 73 of 188 slots) but chose them better" },
  { label: "Generalizes to unseen objects", value: "Full stayed ahead of Base for the sandwich, hair dryer, and scissors, which were absent from the training data" },
];

const implications = [
  { title: "Anchor feedback to object–affordance pairs", desc: "Expectations depend on the action, not only the object. One configuration per object rarely fits all of its actions." },
  { title: "Gate modalities selectively", desc: "Removing incongruent cues matters as much as adding relevant ones. Vibration alone often suffices for simple mechanical actions." },
  { title: "Balance physical consistency and personalization", desc: "Combine deterministic rules for recurring physical mismatches with lightweight calibration for individual preferences." },
];

const colorClass: Record<string, { card: string; dot: string; text: string; badge: string }> = {
  teal:  { card: "bg-teal-50 border-teal-200",   dot: "bg-teal-500",  text: "text-teal-700",  badge: "bg-teal-100 text-teal-700" },
  coral: { card: "bg-coral-50 border-coral-200", dot: "bg-coral-500", text: "text-coral-700", badge: "bg-coral-100 text-coral-700" },
  gold:  { card: "bg-gold-50 border-gold-200",   dot: "bg-gold-500",  text: "text-gold-700",  badge: "bg-gold-100 text-gold-700" },
  slate: { card: "bg-slate-50 border-slate-200", dot: "bg-slate-400", text: "text-slate-600", badge: "bg-slate-100 text-slate-600" },
};

const bibtex = `@inproceedings{Jin2027:afford2hap,
    author    = {Jin, Hyeseong and Hwang, Jaehyeong and Park, Chaeyong},
    title     = {Afford2Hap: Generating Multimodal Haptic Feedback from Object Affordances for VR Interactions},
    booktitle = {Proceedings of the 2027 CHI Conference on Human Factors in Computing Systems},
    series    = {CHI '27},
    year      = {2027},
    publisher = {Association for Computing Machinery},
    address   = {New York, NY, USA}
}`;

function CopyBibtex() {
  const [copied, setCopied] = useState(false);
  return (
    <button
      onClick={() => { navigator.clipboard.writeText(bibtex); setCopied(true); setTimeout(() => setCopied(false), 2000); }}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-teal-50 hover:text-teal-600 text-slate-500 text-xs font-semibold transition-colors"
    >
      {copied ? <><Check size={13} />Copied!</> : <><Copy size={13} />Copy BibTeX</>}
    </button>
  );
}

const smHeightMap: Record<string, string> = {
  "h-56": "sm:max-h-56", "h-64": "sm:max-h-64", "h-72": "sm:max-h-72", "h-80": "sm:max-h-80",
  "h-[27rem]": "sm:max-h-[27rem]", "h-[32rem]": "sm:max-h-[32rem]",
};
function FitImage({ src, alt, caption, h = "h-64" }: { src: string; alt: string; caption?: string; h?: string }) {
  const [err, setErr] = useState(false);
  const smH = smHeightMap[h] ?? "sm:max-h-64";
  return (
    <div className="flex flex-col items-center w-full">
      {!err ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className={`w-full h-auto sm:h-auto sm:w-auto sm:max-w-full ${smH} rounded-xl border border-slate-200 bg-white`}
          onError={() => setErr(true)}
        />
      ) : (
        <div className={`w-full ${h} ${smH} sm:w-48 rounded-xl bg-slate-100 border-2 border-dashed border-slate-200 flex items-center justify-center`}>
          <p className="text-xs text-slate-400 text-center px-2">Add: {src.split("/").pop()}</p>
        </div>
      )}
      {caption && <p className="text-sm text-slate-400 text-center mt-2 italic">{caption}</p>}
    </div>
  );
}

function FullWidthImage({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  const [err, setErr] = useState(false);
  return (
    <div className="flex flex-col items-center w-full">
      {!err ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt}
          className="w-full h-auto rounded-xl border border-slate-200 bg-white"
          onError={() => setErr(true)}
        />
      ) : (
        <div className="w-full aspect-video rounded-xl bg-slate-100 border-2 border-dashed border-slate-200 flex items-center justify-center">
          <p className="text-xs text-slate-400 text-center px-2">Add: {src.split("/").pop()}</p>
        </div>
      )}
      {caption && <p className="text-sm text-slate-400 text-center mt-2 italic">{caption}</p>}
    </div>
  );
}

function KeyList({ items }: { items: { label: string; value: string }[] }) {
  return (
    <ul className="space-y-2 mb-8 mt-5">
      {items.map((r) => (
        <li key={r.label} className="flex gap-2.5 text-sm text-slate-600">
          <span className="shrink-0 w-1.5 h-1.5 rounded-full bg-teal-500 mt-2" />
          <span><span className="font-semibold text-slate-900">{r.label}</span> &mdash; {r.value}</span>
        </li>
      ))}
    </ul>
  );
}

export default function Afford2HapPage() {
  return (
    <div className="bg-white min-h-screen">

      {/* Back */}
      <div className="container-main pt-8 pb-0">
        <Link href="/publications" className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 hover:text-teal-600 transition-colors">
          <ArrowLeft size={15} /> Publications
        </Link>
      </div>

      {/* Hero */}
      <section className="container-main py-10 sm:py-14">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
          <div className="flex flex-wrap gap-2 mb-5">
            <span className="badge badge-teal text-sm px-3 py-1">{paper.venueShort}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 leading-tight mb-6">
            {paper.title}
          </h1>

          <div className="mb-2 flex flex-wrap gap-x-4 gap-y-1">
            {paper.authors.map((a) => (
              <span key={a.name} className="text-base text-slate-700 font-medium">
                {a.url ? (
                  <a href={a.url} target="_blank" rel="noopener noreferrer" className="underline decoration-teal-500 decoration-2 underline-offset-2 hover:decoration-teal-700">
                    {a.name}
                  </a>
                ) : a.name}
                <sup className="text-slate-400 text-xs ml-0.5">{a.affil}{a.note}</sup>
              </span>
            ))}
          </div>
          <p className="text-xs text-slate-400 mb-3">* Equal contribution</p>

          <div className="mb-8 flex flex-wrap gap-x-4 gap-y-0.5">
            {paper.affiliations.map((a) => (
              <span key={a.id} className="text-sm text-slate-400">
                <sup className="mr-0.5">{a.id}</sup>{a.name}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-3">
            <button type="button" disabled className="btn-primary opacity-50 cursor-not-allowed">
              <ExternalLink size={15} /> Paper (Coming Soon)
            </button>
            <a href={paper.demo} target="_blank" rel="noopener" className="btn-secondary">
              <PlayCircle size={15} /> Live Demo
            </a>
            <a href={paper.github} target="_blank" rel="noopener noreferrer" className="btn-secondary">
              <Github size={15} /> GitHub
            </a>
          </div>
        </motion.div>
      </section>

      {/* Teaser */}
      <section className="container-main pb-10">
        <AnimatedSection>
          <FitImage
            src="/images/pub_pages/afford2hap/teaser.png"
            alt="Afford2Hap teaser"
            caption="Fig. 1. Afford2Hap generates personalized multimodal haptic feedback for handheld objects. Different affordances of the same object (hold, pour, shake) map to distinct combinations of vibration, impact, airflow, and thermal feedback."
            h="h-[27rem]"
          />
        </AnimatedSection>
      </section>

      {/* Abstract */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-5 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Abstract
            </h2>
            <p className="text-base text-slate-600 leading-relaxed text-justify">{paper.abstract}</p>
          </AnimatedSection>
        </div>
      </section>

      {/* Key Contributions */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Key Contributions
            </h2>
            <ul className="space-y-4">
              {contributions.map((c, i) => (
                <li key={i} className="flex gap-4">
                  <span className="shrink-0 w-7 h-7 rounded-full bg-teal-500 text-white text-sm font-bold flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <p className="text-base text-slate-600 leading-relaxed text-justify">{c}</p>
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* Framework */}
      <section className="py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Framework Overview
            </h2>
            <p className="text-base text-slate-500 mb-8 text-justify">
              Expected tactile cues depend on how an object is manipulated: holding a hammer, swinging it, and striking a nail feel very different. Afford2Hap therefore conditions haptic generation on object–affordance (O, A) pairs rather than on objects alone, and adapts the result to each user.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            {pipeline.map((p, i) => {
              const c = colorClass[p.color];
              return (
                <AnimatedSection key={p.step} delay={i * 0.07}>
                  <div className={`card p-6 border ${c.card} h-full`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${c.badge}`}>Step {p.step}</span>
                      <span className={`font-bold text-sm ${c.text}`}>{p.title}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{p.desc}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection>
            <FitImage
              src="/images/pub_pages/afford2hap/fig2_overview.png"
              alt="Overview of Afford2Hap"
              caption="Fig. 2. Overview of Afford2Hap: (a) affordance identification, (b) personalized haptic configuration prediction with calibration data and rule-based refinement, and (c) rendering through the multimodal haptic interface."
              h="h-72"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Interface */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Multimodal Haptic Interface
            </h2>
            <p className="text-base text-slate-500 mb-8 text-justify">
              A Meta Quest 3 controller is instrumented with four independently controllable actuators. Vibration, impact, and thermal cues reach the palm directly, while airflow is directed across the back of the hand.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {modalities.map((m, i) => (
              <AnimatedSection key={m.name} delay={i * 0.06} className="h-full">
                <div className="card p-5 h-full">
                  <p className="font-bold text-slate-900 text-sm">{m.name}</p>
                  <p className="text-xs font-semibold text-teal-600 mb-2">{m.device}</p>
                  <p className="text-sm text-slate-500 leading-relaxed">{m.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <FitImage
              src="/images/pub_pages/afford2hap/fig3_interface.png"
              alt="Multimodal haptic interface"
              caption="Fig. 3. (a) System architecture, (b) actuators for the four modalities, and (c) component layout on the Meta Quest 3 controller and the assembled prototype."
              h="h-72"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Exp. 1 */}
      <section className="py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-coral-500 rounded-full inline-block" />
              Exp. 1: What Haptics Do Users Expect?
            </h2>
            <p className="text-base text-slate-500 text-justify">
              From a semantic affordance dataset of 957 action verbs, we curated 66 handheld affordances and paired them with 183 objects, yielding 434 (O, A) pairs such as &ldquo;Grasping an ice cup&rdquo;. Eighty participants indicated which of the four modalities they would expect for each pair, giving 6,944 pair-level evaluations.
            </p>
            <KeyList items={exp1Keys} />
          </AnimatedSection>

          <AnimatedSection>
            <FitImage
              src="/images/pub_pages/afford2hap/fig5_exp1.png"
              alt="Empirical findings in Exp. 1"
              caption="Fig. 5. (a) Per-participant selection rates, (b) number of expected concurrent modalities, (c) participant agreement across 434 pairs, and (d) accuracy of the majority consensus versus a constant-label baseline."
              h="h-80"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Prediction model */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Personalized Prediction Model
            </h2>
            <p className="text-base text-slate-500 mb-8 text-justify">
              A dual-branch model predicts the activation probability of each modality. The data-driven branch reuses Exp. 1 responses for matching or similar pairs, while the attribute-driven branch infers feedback from physical and functional attributes, so it also works for objects never seen before. A short calibration of 40 items adapts both branches to each user without retraining.
            </p>
          </AnimatedSection>

          <AnimatedSection className="mb-8">
            <FitImage
              src="/images/pub_pages/afford2hap/fig7_model.png"
              alt="Haptic modality prediction architecture"
              caption="Fig. 7. Afford2Hap's prediction architecture: data-driven and attribute-driven branches fused by a routing weight determined by the pair-matching outcome."
              h="h-[27rem]"
            />
          </AnimatedSection>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8 items-stretch">
            {predStats.map((s) => (
              <AnimatedSection key={s.label} className="h-full">
                <div className="card p-4 text-center h-full flex flex-col justify-center">
                  <p className="text-2xl font-extrabold text-teal-600 mb-0.5">{s.value}</p>
                  <p className="text-sm font-semibold text-slate-700">{s.label}</p>
                  <p className="text-xs text-slate-400">{s.sub}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection>
            <p className="text-base text-slate-500 mb-8 text-justify">
              With the same 40 calibration responses, the lightweight local model outperformed GPT-4o used with in-context examples (84.1% vs. 81.9%, p &lt; .001), while the zero-shot GPT-4o baseline reached only 68.1%.
            </p>
            <FitImage
              src="/images/pub_pages/afford2hap/fig8_prediction.png"
              alt="Modality prediction performance via simulation"
              caption="Fig. 8. (a) Prediction accuracy by the number of calibration responses. (b) Modality-wise and overall accuracy across models."
              h="h-72"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Exp. 2 */}
      <section className="py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-gold-500 rounded-full inline-block" />
              Exp. 2: Physical Validation &amp; Refinement Rules
            </h2>
            <p className="text-base text-slate-500 text-justify">
              Imagined expectations can differ from what users actually feel. Twenty participants experienced the personalized predictions on the device for 50 pairs each, rated Harmony and Preference, and edited any configuration that did not match their expectations.
            </p>
            <KeyList items={exp2Keys} />
          </AnimatedSection>

          <AnimatedSection>
            <FitImage
              src="/images/pub_pages/afford2hap/fig11_exp2.png"
              alt="Results of Exp. 2"
              caption="Fig. 11. (a) Retention rate per modality, (b) Harmony and Preference before and after modification, (c) ratings for accepted and edited trials, and (d) edits per modality."
              h="h-64"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Exp. 3 */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-3 flex items-center gap-3">
              <span className="w-8 h-1 bg-coral-500 rounded-full inline-block" />
              Exp. 3: Afford2Hap in VR
            </h2>
            <p className="text-base text-slate-500 mb-8 text-justify">
              Eighteen participants freely interacted with ten virtual objects across three themed scenes (Garage, Everyday, Shooting Range). They bound each extracted affordance to a controller input themselves, then rated every object under three rendering conditions. Three of the objects were absent from the Exp. 1 dataset.
            </p>
          </AnimatedSection>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-8">
            {conditions.map((cond, i) => {
              const c = colorClass[cond.color];
              return (
                <AnimatedSection key={cond.id} delay={i * 0.07}>
                  <div className={`card p-6 border ${c.card} h-full`}>
                    <div className="flex items-center gap-3 mb-3">
                      <span className={`w-3 h-3 rounded-full ${c.dot}`} />
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${c.badge}`}>{cond.id}</span>
                      <span className={`font-bold text-sm ${c.text}`}>{cond.title}</span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{cond.desc}</p>
                  </div>
                </AnimatedSection>
              );
            })}
          </div>

          <AnimatedSection className="mb-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-start">
              <FullWidthImage
                src="/images/pub_pages/afford2hap/fig12_scenes.png"
                alt="Authoring workflow and VR scenes"
                caption="Fig. 12. (a–c) Affordance–input mapping workflow. Bottom: the three VR scenes."
              />
              <FullWidthImage
                src="/images/pub_pages/afford2hap/fig13_objects.png"
                alt="Virtual objects used in Exp. 3"
                caption="Fig. 13. The eleven virtual objects (the spray was used for practice only)."
              />
            </div>
          </AnimatedSection>

          <AnimatedSection>
            <KeyList items={exp3Keys} />
            <FitImage
              src="/images/pub_pages/afford2hap/fig15_exp3.png"
              alt="Haptic experience scores in Exp. 3"
              caption="Fig. 15. Haptic experience scores across the three conditions and ten objects (*** p < .001, ** p < .01, * p < .05)."
              h="h-[32rem]"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* Design Implications */}
      <section className="py-14">
        <div className="container-main">
          <AnimatedSection>
            <h2 className="text-2xl font-extrabold text-slate-900 mb-8 flex items-center gap-3">
              <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
              Design Implications
            </h2>
          </AnimatedSection>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {implications.map((g, i) => (
              <AnimatedSection key={g.title} delay={i * 0.06} className="h-full">
                <div className="card p-5 h-full">
                  <div className="flex items-start gap-3 mb-2">
                    <span className="shrink-0 w-6 h-6 rounded-full bg-teal-500 text-white text-xs font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <p className="font-bold text-slate-900 text-sm leading-snug">{g.title}</p>
                  </div>
                  <p className="text-sm text-slate-500 leading-relaxed pl-9">{g.desc}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Citation */}
      <section className="bg-slate-50/70 py-14">
        <div className="container-main">
          <AnimatedSection>
            <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
              <h2 className="text-2xl font-extrabold text-slate-900 flex items-center gap-3">
                <span className="w-8 h-1 bg-teal-500 rounded-full inline-block" />
                Citation
              </h2>
              <CopyBibtex />
            </div>
            <pre className="bg-slate-900 text-slate-100 text-sm rounded-xl p-5 overflow-x-auto leading-relaxed font-mono">
              {bibtex}
            </pre>
          </AnimatedSection>
        </div>
      </section>

      {/* Acknowledgment */}
      <div className="container-main py-8 text-center">
        <p className="text-sm text-slate-400">
          This work was partly supported by the IITP ICT Creative Consilience Program (IITP-2027-RS-2020-II201819) and by the National Research Foundation of Korea (RS-2026-25483739), funded by the Korea government (MSIT).
        </p>
      </div>

    </div>
  );
}
