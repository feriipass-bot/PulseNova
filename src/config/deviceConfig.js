const deviceConfig = {
  whoop: {
    name: "WHOOP",
    icon: "🟢",
    status: "not_connected",
    features: [
      "Recovery",
      "Strain",
      "Sleep",
      "HRV"
    ],
  },

  fitbit: {
    name: "Fitbit",
    icon: "🔵",
    status: "not_connected",
    features: [
      "Sleep",
      "Heart Rate",
      "Activity"
    ],
  },

  garmin: {
    name: "Garmin",
    icon: "🟠",
    status: "not_connected",
    features: [
      "Training",
      "Health",
      "Heart Rate"
    ],
  },
}

export default deviceConfig