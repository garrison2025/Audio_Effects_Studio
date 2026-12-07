export const presets=[
  {
    "id": "slowed-reverb-dream",
    "category": "Slowed & Reverb",
    "name": "Dream",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.87,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.35,
          "decaySeconds": 2.4,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-warm",
    "category": "Slowed & Reverb",
    "name": "Warm",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.92,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.25,
          "decaySeconds": 1.6,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 5000,
              "gainDb": -2,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-deep",
    "category": "Slowed & Reverb",
    "name": "Deep",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.78,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.4,
          "decaySeconds": 3.2,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-chill",
    "category": "Slowed & Reverb",
    "name": "Chill",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.94,
          "mode": "preservePitch",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.2,
          "decaySeconds": 1.8,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-midnight",
    "category": "Slowed & Reverb",
    "name": "Midnight",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.82,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.3,
          "decaySeconds": 4,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowpass",
              "frequencyHz": 5000,
              "gainDb": 0,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-haze",
    "category": "Slowed & Reverb",
    "name": "Haze",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.9,
          "mode": "preservePitch",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.45,
          "decaySeconds": 3.5,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-soft-room",
    "category": "Slowed & Reverb",
    "name": "Soft Room",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.96,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.15,
          "decaySeconds": 0.8,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "slowed-reverb-wide-dream",
    "category": "Slowed & Reverb",
    "name": "Wide Dream",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.85,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.3,
          "decaySeconds": 2.8,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "spatial",
        "enabled": true,
        "params": {
          "width": 1.2,
          "earlyReflectionWet": 0,
          "earlyReflectionMs": 18,
          "seed": 43
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-classic",
    "category": "Nightcore",
    "name": "Classic",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.25,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 6000,
              "gainDb": 2,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-bright",
    "category": "Nightcore",
    "name": "Bright",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.3,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 6000,
              "gainDb": 3,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-soft",
    "category": "Nightcore",
    "name": "Soft",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.15,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 6000,
              "gainDb": 1,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-energetic",
    "category": "Nightcore",
    "name": "Energetic",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.42,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowshelf",
              "frequencyHz": 120,
              "gainDb": 1,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-clean",
    "category": "Nightcore",
    "name": "Clean",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.22,
          "mode": "independent",
          "independentSemitones": 3
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "nightcore-hyper",
    "category": "Nightcore",
    "name": "Hyper",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 1.55,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.1,
          "decaySeconds": 0.5,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "daycore-daylight",
    "category": "Daycore",
    "name": "Daylight",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.9,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0,
          "decaySeconds": 0.2,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "daycore-low-tide",
    "category": "Daycore",
    "name": "Low Tide",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.75,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.12,
          "decaySeconds": 1,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "daycore-soft-day",
    "category": "Daycore",
    "name": "Soft Day",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.9,
          "mode": "independent",
          "independentSemitones": -2
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "daycore-dusk",
    "category": "Daycore",
    "name": "Dusk",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.82,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 5000,
              "gainDb": -3,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-tape",
    "category": "Lo-fi & Vaporwave",
    "name": "Tape",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.95,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowpass",
              "frequencyHz": 6000,
              "gainDb": 0,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 2,
          "wet": 0.25
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-dust",
    "category": "Lo-fi & Vaporwave",
    "name": "Dust",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowpass",
              "frequencyHz": 4000,
              "gainDb": 0,
              "Q": 0.707
            },
            {
              "type": "highpass",
              "frequencyHz": 100,
              "gainDb": 0,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "bitcrush",
        "enabled": true,
        "params": {
          "bits": 12,
          "targetRateHz": 48000,
          "wet": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-vapor",
    "category": "Lo-fi & Vaporwave",
    "name": "Vapor",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "tempoPitch",
        "enabled": true,
        "params": {
          "rate": 0.8,
          "mode": "linked",
          "independentSemitones": 0
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.25,
          "decaySeconds": 2,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-retro-radio",
    "category": "Lo-fi & Vaporwave",
    "name": "Retro Radio",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highpass",
              "frequencyHz": 300,
              "gainDb": 0,
              "Q": 0.707
            },
            {
              "type": "lowpass",
              "frequencyHz": 3400,
              "gainDb": 0,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 3,
          "wet": 0.25
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-warm-vinyl",
    "category": "Lo-fi & Vaporwave",
    "name": "Warm Vinyl",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowshelf",
              "frequencyHz": 120,
              "gainDb": 2,
              "Q": 0.707
            },
            {
              "type": "highshelf",
              "frequencyHz": 5000,
              "gainDb": -4,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 2,
          "wet": 0.3
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "lo-fi-vaporwave-arcade",
    "category": "Lo-fi & Vaporwave",
    "name": "Arcade",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "bitcrush",
        "enabled": true,
        "params": {
          "bits": 10,
          "targetRateHz": 16000,
          "wet": 1
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.08,
          "decaySeconds": 0.5,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-small-room",
    "category": "Reverb",
    "name": "Small Room",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.2,
          "decaySeconds": 0.35,
          "preDelayMs": 10,
          "dampingHz": 6500,
          "irKind": "room",
          "seed": 101
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-studio-room",
    "category": "Reverb",
    "name": "Studio Room",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.22,
          "decaySeconds": 0.7,
          "preDelayMs": 15,
          "dampingHz": 7000,
          "irKind": "room",
          "seed": 102
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-chamber",
    "category": "Reverb",
    "name": "Chamber",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.28,
          "decaySeconds": 1.4,
          "preDelayMs": 20,
          "dampingHz": 5800,
          "irKind": "chamber",
          "seed": 103
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-hall",
    "category": "Reverb",
    "name": "Hall",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.35,
          "decaySeconds": 2.8,
          "preDelayMs": 35,
          "dampingHz": 6000,
          "irKind": "hall",
          "seed": 104
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-large-hall",
    "category": "Reverb",
    "name": "Large Hall",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.4,
          "decaySeconds": 4.5,
          "preDelayMs": 45,
          "dampingHz": 5500,
          "irKind": "hall",
          "seed": 105
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-plate-style",
    "category": "Reverb",
    "name": "Plate-style",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.3,
          "decaySeconds": 1.8,
          "preDelayMs": 15,
          "dampingHz": 8000,
          "irKind": "plate",
          "seed": 106
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-cathedral-style",
    "category": "Reverb",
    "name": "Cathedral-style",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.45,
          "decaySeconds": 6,
          "preDelayMs": 50,
          "dampingHz": 4500,
          "irKind": "hall",
          "seed": 107
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-short-ambience",
    "category": "Reverb",
    "name": "Short Ambience",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.15,
          "decaySeconds": 0.2,
          "preDelayMs": 0,
          "dampingHz": 7000,
          "irKind": "room",
          "seed": 108
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-dark-space",
    "category": "Reverb",
    "name": "Dark Space",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.35,
          "decaySeconds": 3.4,
          "preDelayMs": 20,
          "dampingHz": 2500,
          "irKind": "hall",
          "seed": 109
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "reverb-airy-tail",
    "category": "Reverb",
    "name": "Airy Tail",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.3,
          "decaySeconds": 4,
          "preDelayMs": 20,
          "dampingHz": 10000,
          "irKind": "plate",
          "seed": 110
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-slow-orbit",
    "category": "Spatial Audio",
    "name": "Slow Orbit",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "autoPan",
        "enabled": true,
        "params": {
          "periodSeconds": 16,
          "depth": 0.75,
          "phaseDegrees": 0,
          "curve": "equalPower"
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-wide-orbit",
    "category": "Spatial Audio",
    "name": "Wide Orbit",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "autoPan",
        "enabled": true,
        "params": {
          "periodSeconds": 10,
          "depth": 0.95,
          "phaseDegrees": 0,
          "curve": "equalPower"
        }
      },
      {
        "type": "reverb",
        "enabled": true,
        "params": {
          "wet": 0.15,
          "decaySeconds": 1.2,
          "preDelayMs": 20,
          "dampingHz": 6000,
          "irKind": "room",
          "seed": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-gentle",
    "category": "Spatial Audio",
    "name": "Gentle",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "autoPan",
        "enabled": true,
        "params": {
          "periodSeconds": 24,
          "depth": 0.35,
          "phaseDegrees": 0,
          "curve": "equalPower"
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-fast-sweep",
    "category": "Spatial Audio",
    "name": "Fast Sweep",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "autoPan",
        "enabled": true,
        "params": {
          "periodSeconds": 4,
          "depth": 0.8,
          "phaseDegrees": 0,
          "curve": "equalPower"
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-fixed-wide",
    "category": "Spatial Audio",
    "name": "Fixed Wide",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "spatial",
        "enabled": true,
        "params": {
          "width": 1.25,
          "earlyReflectionWet": 0.1,
          "earlyReflectionMs": 18,
          "seed": 43
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "spatial-audio-center-space",
    "category": "Spatial Audio",
    "name": "Center Space",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "spatial",
        "enabled": true,
        "params": {
          "width": 0.85,
          "earlyReflectionWet": 0.2,
          "earlyReflectionMs": 18,
          "seed": 43
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-vocal-clarity",
    "category": "Equalizer",
    "name": "Vocal Clarity",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "peaking",
              "frequencyHz": 250,
              "gainDb": -2,
              "Q": 1
            },
            {
              "type": "peaking",
              "frequencyHz": 3000,
              "gainDb": 3,
              "Q": 1
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-bass-lift",
    "category": "Equalizer",
    "name": "Bass Lift",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowshelf",
              "frequencyHz": 100,
              "gainDb": 4,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-air",
    "category": "Equalizer",
    "name": "Air",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 8000,
              "gainDb": 3,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-warmth",
    "category": "Equalizer",
    "name": "Warmth",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "lowshelf",
              "frequencyHz": 180,
              "gainDb": 2,
              "Q": 0.707
            },
            {
              "type": "highshelf",
              "frequencyHz": 5000,
              "gainDb": -2,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-de-mud",
    "category": "Equalizer",
    "name": "De-mud",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "peaking",
              "frequencyHz": 300,
              "gainDb": -4,
              "Q": 1.1
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-presence",
    "category": "Equalizer",
    "name": "Presence",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "peaking",
              "frequencyHz": 2000,
              "gainDb": 2,
              "Q": 1
            },
            {
              "type": "peaking",
              "frequencyHz": 5000,
              "gainDb": 1,
              "Q": 1
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-soft-treble",
    "category": "Equalizer",
    "name": "Soft Treble",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highshelf",
              "frequencyHz": 6000,
              "gainDb": -4,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "equalizer-speech-focus",
    "category": "Equalizer",
    "name": "Speech Focus",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highpass",
              "frequencyHz": 100,
              "gainDb": 0,
              "Q": 0.707
            },
            {
              "type": "peaking",
              "frequencyHz": 2500,
              "gainDb": 3,
              "Q": 1
            }
          ]
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-soft-saturation",
    "category": "Distortion",
    "name": "Soft Saturation",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 3,
          "wet": 1
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-warm-drive",
    "category": "Distortion",
    "name": "Warm Drive",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 6,
          "wet": 0.4
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-bitcrush-light",
    "category": "Distortion",
    "name": "Bitcrush Light",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "bitcrush",
        "enabled": true,
        "params": {
          "bits": 12,
          "targetRateHz": 48000,
          "wet": 0.35
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-pixel",
    "category": "Distortion",
    "name": "Pixel",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "bitcrush",
        "enabled": true,
        "params": {
          "bits": 8,
          "targetRateHz": 12000,
          "wet": 0.5
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-telephone",
    "category": "Distortion",
    "name": "Telephone",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "eq",
        "enabled": true,
        "params": {
          "bands": [
            {
              "type": "highpass",
              "frequencyHz": 300,
              "gainDb": 0,
              "Q": 0.707
            },
            {
              "type": "lowpass",
              "frequencyHz": 3400,
              "gainDb": 0,
              "Q": 0.707
            }
          ]
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 3,
          "wet": 0.25
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  },
  {
    "id": "distortion-crunch",
    "category": "Distortion",
    "name": "Crunch",
    "version": 1,
    "chain": [
      {
        "type": "gain",
        "enabled": true,
        "params": {
          "db": -6
        }
      },
      {
        "type": "distortion",
        "enabled": true,
        "params": {
          "algorithm": "softClip",
          "driveDb": 12,
          "wet": 0.55
        }
      },
      {
        "type": "limiter",
        "enabled": true,
        "params": {
          "ceilingDb": -1,
          "lookaheadMs": 5,
          "releaseMs": 100
        }
      }
    ],
    "status": "PROPOSED_NOT_TESTED"
  }
];
export const visualizers=["Spectrum Bars","Mirror Spectrum","Radial Spectrum","Orbit Rings","Live Waveform","Twin Wave","Neon Ribbon","Particle Pulse","Starfield","Retro Grid","Cassette","Vinyl Orbit","Album Frame","Podcast Line","Frequency Tiles","Minimal Pulse"];
