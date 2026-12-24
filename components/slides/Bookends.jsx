"use client";
import { useSlide } from "../SlideContext";
import { Action, Photo, Rise, Scene, Title } from "./ui";

const shell = "flex flex-1 flex-col justify-end px-5 pt-24 pb-20 fit:h-full fit:px-16 fit:pt-12 fit:pb-16";

export const CoverBackdrop = () => (
  <Photo src="/photos/trusses.jpg" overlay="bg-[linear-gradient(0deg,#10272d_4%,#10272dd9_42%,#10272d40_78%,#10272d99)]" />
);

export function Cover() {
  const { goTo } = useSlide();
  return (
    <Scene className={shell}>
      <Rise as="p" className="mb-auto font-display text-3xl font-bold fit:text-[34px]">Nahai <span className="font-sans text-lg font-semibold">Insurance Services</span></Rise>
      <Title as="h1" className="fit:text-[min(4.65cqw,8.8cqh)]">Institutional expertise. The attention of an owner</Title>
      <Rise i={2} as="p" className="mt-4 max-w-[34ch] text-xl leading-snug fit:max-w-none fit:text-[26px]">The case for Nahai over a global brokerage: $200M to $400M wood-frame developments</Rise>
      <Rise i={4} className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-5 fit:mt-9">
        <Action onClick={() => goTo(1)}>Start the presentation</Action>
        <div className="text-lg leading-snug">
          <p className="font-semibold">Prepared exclusively for Align Real Estate</p>
          <p className="text-haze">December 2026 / Confidential discussion draft</p>
        </div>
      </Rise>
    </Scene>
  );
}

export const ClosingBackdrop = () => (
  <Photo src="/photos/harbor.jpg" position="50% 30%" overlay="bg-[linear-gradient(0deg,#10272d_8%,#10272de6_46%,#10272d59_80%)]" />
);

export function Closing() {
  const { goTo } = useSlide();
  return (
    <Scene className={shell}>
      <Title className="fit:text-[min(6.6cqw,12.5cqh)]">JW, you are an entrepreneur.</Title>
      <Rise i={3} as="p" className="mt-3 font-display text-[28px] leading-[1.1] font-semibold text-timber fit:text-[min(3.35cqw,6.3cqh)] fit:whitespace-nowrap">Why accept the bureaucracy you have worked to escape?</Rise>
      <div className="mt-8 grid gap-x-14 gap-y-5 fit:mt-10 fit:grid-cols-[1.15fr_1fr]">
        <Rise i={5} as="p" className="text-xl leading-normal fit:text-[23px]">At Nahai, you deal directly with the owners of the firm. Your business matters to us personally. Our interests are aligned, and our reputation is on the line.</Rise>
        <Rise i={6} as="p" className="text-lg leading-normal text-haze fit:text-xl">Give us one development to evaluate. Compare our proposed program with Gallagher’s, insurer by insurer and provision by provision.</Rise>
      </div>
      <Rise i={8} className="mt-8 flex flex-wrap items-center gap-x-9 gap-y-5">
        <Action onClick={() => goTo(12)}>Compare the two firms</Action>
        <p className="text-lg"><span className="font-semibold">Shahrad Nahai</span> / Managing Principal</p>
      </Rise>
    </Scene>
  );
}
