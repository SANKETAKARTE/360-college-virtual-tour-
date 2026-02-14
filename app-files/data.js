var APP_DATA = {
  "scenes": [
    {
      "id": "0-hostel-gym",
      "name": "Hostel Gym",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "yaw": 0,
        "pitch": 0,
        "fov": 1.1678810529903434
      },
      "linkHotspots": [
        {
          "yaw": 0.3649119692874976,
          "pitch": 0,
          "rotation": 0,
          "target": "1-university-workshop"
        },
        {
          "yaw": 0.3649119692874976,
          "pitch": 0,
          "rotation": 1.5707963267948966,
          "target": "1-university-workshop"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "1-university-workshop",
      "name": "University Workshop",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        },
        {
          "tileSize": 512,
          "size": 1024
        },
        {
          "tileSize": 512,
          "size": 2048
        }
      ],
      "faceSize": 2048,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 1.0654864533177335,
          "pitch": 0.2654954001890175,
          "rotation": 0,
          "target": "0-hostel-gym"
        },
        {
          "yaw": 1.9897789366998495,
          "pitch": 0.2775202599903732,
          "rotation": 0,
          "target": "2-seminar-hall"
        }
      ],
      "infoHotspots": []
    },
    {
      "id": "2-seminar-hall",
      "name": "seminar hall",
      "levels": [
        {
          "tileSize": 256,
          "size": 256,
          "fallbackOnly": true
        },
        {
          "tileSize": 512,
          "size": 512
        }
      ],
      "faceSize": 250,
      "initialViewParameters": {
        "pitch": 0,
        "yaw": 0,
        "fov": 1.5707963267948966
      },
      "linkHotspots": [
        {
          "yaw": 2.4800456984027974,
          "pitch": 0.16884027292732107,
          "rotation": 0,
          "target": "0-hostel-gym"
        }
      ],
      "infoHotspots": []
    }
  ],
  "name": "tour",
  "settings": {
    "mouseViewMode": "drag",
    "autorotateEnabled": true,
    "fullscreenButton": true,
    "viewControlButtons": true
  }
};
