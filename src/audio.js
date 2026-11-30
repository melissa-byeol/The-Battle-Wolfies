const WolfiesAudio = (() => {
  const { STAGE_TRACKS } = WolfiesCatalog;

  let audioEnabled = false;
  let currentTrackKey = null;
  let currentAudioObj = null;

  function playStageTrack(trackKey) {
    const track = STAGE_TRACKS[trackKey];
    if (!track) return;

    if (!track.forcePlay && !audioEnabled) {
      stopCurrentAudio();
      return;
    }

    if (currentTrackKey === trackKey && currentAudioObj && !currentAudioObj.paused) {
      return;
    }

    stopCurrentAudio();

    const audio = new Audio(track.src);
    audio.loop = true;
    currentTrackKey = trackKey;
    currentAudioObj = audio;
    audio.play().catch(() => {});
  }

  function stopCurrentAudio() {
    if (currentAudioObj) {
      currentAudioObj.pause();
      currentAudioObj.currentTime = 0;
    }
    currentAudioObj = null;
    currentTrackKey = null;
  }

  function restoreMenuTrackIfEnabled() {
    stopCurrentAudio();
    if (audioEnabled) {
      playStageTrack('menu');
    }
  }

  function toggle(useMenuTrack) {
    audioEnabled = !audioEnabled;
    if (useMenuTrack) restoreMenuTrackIfEnabled();
    return audioEnabled;
  }

  return { playStageTrack, restoreMenuTrackIfEnabled, toggle };
})();
