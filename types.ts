
export type StationID = 'khufu' | 'khafre' | 'menkaure' | 'sphinx';

export interface Station {
  id: StationID;
  name: string;
  description: string;
  history: string;
  image: string;
  panoramaUrl: string;
}

export interface BuilderRole {
  id: string;
  title: string;
  description: string;
  promptSuffix: string;
  icon: string;
}

export interface Scenario {
  id: string;
  title: string;
  description: string;
  prompt: string;
  image: string;
}

export interface Artifact {
  id: string;
  name: string;
  stationId: StationID;
  description: string;
  significance: string;
  icon: string;
}

export type AppView = 'home' | 'station' | 'photo-booth' | 'panorama' | 'inventory';
