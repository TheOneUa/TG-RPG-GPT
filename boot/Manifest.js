"use strict";

(function (TGRPG) {

    TGRPG.Boot.Manifest = {

        classic: {

            version: "5.3.10",

            preload: {

                images: [

                ],

                sounds: [

                ],

                json: [

                ]

            },

            scripts: [

                "js/config.js",

                "js/telegram/Haptic.js",
                "js/telegram/Auth.js",

                "js/core/Particle.js",
                "js/core/FText.js",
                "js/core/NPC.js",
                "js/core/Item.js",
                "js/core/Enemy.js",
                "js/core/Player.js",

                "js/world/Village.js",
                "js/world/House.js",
                "js/world/Dungeon.js",
                "js/world/Portal.js",

                "js/systems/Achievements.js",
                "js/systems/Quests.js",
                "js/systems/Shop.js",
                "js/systems/Masters.js",
                "js/systems/Save.js",

                "js/ui/Input.js",
                "js/ui/HUD.js",
                "js/ui/Modal.js",

                "js/utils/SpriteConfig.js",
                "js/utils/SpriteEngine.js",
                "js/utils/Pathfinding.js",
                "js/utils/Canvas.js",

                "js/main.js"

            ]

        },

        nextgen: {

            version: "6.0.0-alpha",

            preload: {

                images: [

                ],

                sounds: [

                ],

                json: [

                ]

            },

            scripts: [

                "src/main.js"

            ]

        }

    };

})(window.TGRPG);