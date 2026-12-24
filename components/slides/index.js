import { Closing, ClosingBackdrop, Cover, CoverBackdrop } from "./Bookends";
import { Challenge, ChallengeBackdrop, DirectAccess, Layers, Questions } from "./TheCase";
import { Hole, Markets, Ocip, Placement } from "./TheProgram";
import Capacity from "./Capacity";
import { Advisory, Compare, Counsel } from "./TheProof";
import { Commitments, Team, Work, WorkBackdrop } from "./ThePeople";

/** Deck order. `ground` is the full-bleed colour: paper, pale, timber, teal or ink. */
export const slides = [
  { id: "cover", title: "Institutional expertise. The attention of an owner", ground: "ink", Slide: Cover, Backdrop: CoverBackdrop },
  { id: "priority", title: "How important is Align to its broker?", ground: "paper", Slide: Questions },
  { id: "fatigue", title: "Bureaucratic fatigue: an entrepreneur’s case for Nahai", ground: "ink", Slide: Layers },
  { id: "access", title: "One firm. One team. Direct access", ground: "paper", Slide: DirectAccess },
  { id: "challenge", title: "The $400M challenge is an insurance problem", ground: "ink", Slide: Challenge, Backdrop: ChallengeBackdrop },
  { id: "placement", title: "Who owns the placement from day one?", ground: "timber", Slide: Placement },
  { id: "capacity", title: "The $400M capacity case, layer by layer", ground: "ink", Slide: Capacity },
  { id: "markets", title: "Global capacity without global bureaucracy", ground: "paper", Slide: Markets },
  { id: "ocip", title: "A $50M OCIP must work as one program", ground: "teal", Slide: Ocip },
  { id: "hole", title: "A $50M tower can leave a $10M hole", ground: "ink", Slide: Hole },
  { id: "counsel", title: "Independent counsel raises the standard", ground: "paper", Slide: Counsel },
  { id: "advisory", title: "Technical depth demonstrated in our advisory work", ground: "timber", Slide: Advisory },
  { id: "compare", title: "Gallagher has the scale. Make it prove the advantage", ground: "paper", Slide: Compare },
  { id: "team", title: "Know exactly who will work for Align", ground: "teal", Slide: Team },
  { id: "commitments", title: "We will invest in the relationship", ground: "paper", Slide: Commitments },
  { id: "work", title: "Judge our capability by the work", ground: "ink", Slide: Work, Backdrop: WorkBackdrop },
  { id: "closing", title: "JW, you are an entrepreneur.", ground: "ink", Slide: Closing, Backdrop: ClosingBackdrop },
];
