'use client';
import { FormData } from '@/lib/types';
import FormField from '../FormField';
import TextInput from '../TextInput';

interface Props { data: FormData; update: (d: Partial<FormData>) => void; errors: string[]; }

export default function Step3Platforms({ data, update }: Props) {
  return (
    <div className="space-y-1">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Spotify URL">
          <TextInput value={data.spotifyUrl} onChange={v => update({ spotifyUrl: v })} placeholder="open.spotify.com/artist/..." />
        </FormField>
        <FormField label="Spotify Followers">
          <TextInput value={data.spotifyFollowers} onChange={v => update({ spotifyFollowers: v })} placeholder="e.g. 5000" />
        </FormField>
      </div>
      <FormField label="Apple Music URL">
        <TextInput value={data.appleMusicUrl} onChange={v => update({ appleMusicUrl: v })} placeholder="music.apple.com/..." />
      </FormField>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="SoundCloud URL">
          <TextInput value={data.soundcloudUrl} onChange={v => update({ soundcloudUrl: v })} placeholder="soundcloud.com/..." />
        </FormField>
        <FormField label="SoundCloud Followers">
          <TextInput value={data.soundcloudFollowers} onChange={v => update({ soundcloudFollowers: v })} placeholder="e.g. 2000" />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="YouTube URL">
          <TextInput value={data.youtubeUrl} onChange={v => update({ youtubeUrl: v })} placeholder="youtube.com/@..." />
        </FormField>
        <FormField label="YouTube Subscribers">
          <TextInput value={data.youtubeSubscribers} onChange={v => update({ youtubeSubscribers: v })} placeholder="e.g. 10000" />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Instagram Handle">
          <TextInput value={data.instagramHandle} onChange={v => update({ instagramHandle: v })} placeholder="@yourhandle" />
        </FormField>
        <FormField label="Instagram Followers">
          <TextInput value={data.instagramFollowers} onChange={v => update({ instagramFollowers: v })} placeholder="e.g. 25000" />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="TikTok Handle">
          <TextInput value={data.tiktokHandle} onChange={v => update({ tiktokHandle: v })} placeholder="@yourhandle" />
        </FormField>
        <FormField label="TikTok Followers">
          <TextInput value={data.tiktokFollowers} onChange={v => update({ tiktokFollowers: v })} placeholder="e.g. 50000" />
        </FormField>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Monthly Listeners">
          <TextInput value={data.monthlyListeners} onChange={v => update({ monthlyListeners: v })} placeholder="Across all platforms" />
        </FormField>
        <FormField label="Most Streamed Song">
          <TextInput value={data.mostStreamedSong} onChange={v => update({ mostStreamedSong: v })} placeholder="Song name + stream count" />
        </FormField>
      </div>
    </div>
  );
}
