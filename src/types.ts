export type SlideSection =
  | 'intro'
  | 'menu'
  | 'guide'
  | 'materi'
  | 'video'
  | 'latihan'
  | 'kuis'
  | 'hasil'
  | 'game'
  | 'kesimpulan'
  | 'penutup';

export interface SlideMeta {
  id: number;
  title: string;
  sub: string;
  section: SlideSection;
}

export type SoftwareCategory = 'system' | 'middleware' | 'application' | 'utility' | 'programming';

export interface SoftwareComponentInfo {
  id: string;
  name: string;
  category: SoftwareCategory;
  categoryLabel: string;
  iconName: string;
  description: string;
  detail: string;
  example: string;
}

export interface QuestionOption {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export interface PracticeQuestion {
  id: number;
  question: string;
  options: QuestionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  hint: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: QuestionOption[];
  correctAnswer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface VideoChapter {
  title: string;
  time: string;
  desc: string;
}

export interface GuideItem {
  id: number;
  title: string;
  desc: string;
  detail: string;
  slideId: number;
}

export type GameItemCategory = 'system' | 'application' | 'programming' | 'hazard';
export type PowerUpType = 'double' | 'slow' | 'shield' | 'heal' | 'magnet';

export interface GameCatalogItem {
  name: string;
  category: GameItemCategory;
  categoryLabel: string;
  icon: string;
  powerUp?: PowerUpType;
}

export interface FallingEntity extends GameCatalogItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  drift: number;
  rotation: number;
  rotSpeed: number;
}

export interface FloatingFeedback {
  id: number;
  x: number;
  y: number;
  text: string;
  tone: 'good' | 'bad' | 'power' | 'shield';
}

export interface ParticleSpark {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  life: number;
}
