/**
 * Wrappers shared by the Screens stories: the page frame, and Settings and the location dialog
 * with saves kept in memory, so the stories respond like the app. Made-up places only.
 */
import { useState } from 'react';
import * as S from '../fixtures/sample';
import { sampleExploreData } from '../app/App';
import { ExplorePage } from '../pages/ExplorePage';
import { SettingsPage } from '../pages/SettingsPage';
import { sampleAutocomplete, sampleLookup } from '../fixtures/sampleSettings';
import { activePlace, type LocalSettings } from '../settings/settings';
import { LocationButton, LocationDialog } from '../settings/LocationDialog';

export const Frame = ({ children }: { children: React.ReactNode }) => <div className="h-screen bg-secondary">{children}</div>;

export function SettingsStory({ initial, online }: { initial: LocalSettings; online: boolean }) {
  const [settings, setSettings] = useState(initial);
  return (
    <Frame><SettingsPage data={sampleExploreData} defaultCenter={S.coverage.center} settings={settings}
      onChange={async (s) => { setSettings(s); return true; }} lookup={sampleLookup} autocomplete={sampleAutocomplete} online={online}
      onGoOnline={() => {}} onOpenMap={() => {}} onOpenGames={() => {}} /></Frame>
  );
}

export function LocationStory({ initial, firstRun }: { initial: LocalSettings; firstRun: boolean }) {
  const [settings, setSettings] = useState(initial);
  const [open, setOpen] = useState(true);
  const [first, setFirst] = useState(firstRun);
  const place = activePlace(settings);
  const data = place ? { ...sampleExploreData, coverage: { ...sampleExploreData.coverage, center: [place.lon, place.lat] as [number, number] } } : sampleExploreData;
  return (
    <Frame>
      <ExplorePage key={`${place?.id ?? 'pin'}-${settings.radiusMiles}`} data={data}
        initialFilters={{ ...S.defaultFilters, pin: data.coverage.center, radiusMiles: settings.radiusMiles }}
        locationSlot={<LocationButton settings={settings} defaultLabel="Sample pin" onPress={() => { setFirst(false); setOpen(true); }} />} />
      <LocationDialog isOpen={open} onOpenChange={setOpen} firstRun={first} data={sampleExploreData} defaultLabel="Sample pin"
        settings={settings} onChange={async (s) => { setSettings(s); return true; }} lookup={sampleLookup} autocomplete={sampleAutocomplete} online onGoOnline={() => {}} />
    </Frame>
  );
}
