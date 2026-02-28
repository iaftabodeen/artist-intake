export interface DiscographyEntry {
  title: string;
  type: string; // single, EP, album, mixtape
  date: string;
  streams: string;
}

export interface FormData {
  // Step 1 - Personal
  legalName: string;
  stageName: string;
  dob: string;
  phone: string;
  email: string;
  city: string;
  state: string;

  // Step 2 - Music Profile
  primaryGenres: string;
  influences: string;
  yearsActive: string;
  songsReleased: string;
  similarArtists: string;
  whatMakesYouDifferent: string;

  // Step 3 - Platforms
  spotifyUrl: string;
  spotifyFollowers: string;
  appleMusicUrl: string;
  soundcloudUrl: string;
  soundcloudFollowers: string;
  youtubeUrl: string;
  youtubeSubscribers: string;
  instagramHandle: string;
  instagramFollowers: string;
  tiktokHandle: string;
  tiktokFollowers: string;
  monthlyListeners: string;
  mostStreamedSong: string;

  // Step 4 - Discography
  discography: DiscographyEntry[];

  // Step 5 - Team
  manager: string;
  producers: string;
  engineer: string;
  photographer: string;
  videographer: string;
  distributor: string;
  pr: string;
  currentLabel: string;
  contractStatus: string;

  // Step 6 - Goals
  sixMonthGoals: string;
  twoYearGoals: string;
  topPriorities: string;
  dreamCollab: string;
  needsFromManagement: string[];

  // Step 7 - Content & Branding
  hasProfessionalPhotos: string;
  hasLogo: string;
  musicVideosCount: string;
  socialMediaFrequency: string;
  comfortOnCamera: string;
  contentTypesWilling: string[];

  // Step 8 - Music Pipeline
  unreleasedSongs: string;
  songsInProgress: string;
  recordingFrequency: string;
  writesOwnMusic: string;
  produces: string;
  hasStudio: string;

  // Step 9 - Live Performance
  performedLive: string;
  biggestShow: string;
  openToPerforming: string;
  setlistReady: string;

  // Step 10 - Business & Legal
  hasLLC: string;
  proRegistration: string;
  ipiNumber: string;
  ownsMasters: string;
  pendingLegal: string;

  // Step 11 - Availability
  fullTimeMusic: string;
  hoursPerWeek: string;
  ableToInvest: string;
  monthlyBudget: string;

  // Step 12 - Additional
  additionalNotes: string;
}

export interface Submission {
  id: string;
  timestamp: string;
  reviewed: boolean;
  data: FormData;
}

export const defaultFormData: FormData = {
  legalName: '', stageName: '', dob: '', phone: '', email: '', city: '', state: '',
  primaryGenres: '', influences: '', yearsActive: '', songsReleased: '', similarArtists: '', whatMakesYouDifferent: '',
  spotifyUrl: '', spotifyFollowers: '', appleMusicUrl: '', soundcloudUrl: '', soundcloudFollowers: '',
  youtubeUrl: '', youtubeSubscribers: '', instagramHandle: '', instagramFollowers: '',
  tiktokHandle: '', tiktokFollowers: '', monthlyListeners: '', mostStreamedSong: '',
  discography: [],
  manager: '', producers: '', engineer: '', photographer: '', videographer: '', distributor: '', pr: '',
  currentLabel: '', contractStatus: '',
  sixMonthGoals: '', twoYearGoals: '', topPriorities: '', dreamCollab: '', needsFromManagement: [],
  hasProfessionalPhotos: '', hasLogo: '', musicVideosCount: '', socialMediaFrequency: '',
  comfortOnCamera: '', contentTypesWilling: [],
  unreleasedSongs: '', songsInProgress: '', recordingFrequency: '', writesOwnMusic: '', produces: '', hasStudio: '',
  performedLive: '', biggestShow: '', openToPerforming: '', setlistReady: '',
  hasLLC: '', proRegistration: '', ipiNumber: '', ownsMasters: '', pendingLegal: '',
  fullTimeMusic: '', hoursPerWeek: '', ableToInvest: '', monthlyBudget: '',
  additionalNotes: '',
};
