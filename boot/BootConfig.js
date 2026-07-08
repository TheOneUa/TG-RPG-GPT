/**
 * ==========================================================
 * TG-RPG NextGen Engine 6.0
 * Boot Configuration
 * Build: 0002
 * ==========================================================
 */

"use strict";

(function (TGRPG) {

    TGRPG.Version = {

        major: 6,
        minor: 0,
        patch: 0,

        build: 2,

        stage: "alpha",

        getFullVersion() {

            return `${this.major}.${this.minor}.${this.patch}-${this.stage}`;

        }

    };

    TGRPG.Config = {

        developerMode: false,

        autoLoadSave: true,

        showBootScreen: true,

        defaultEngine: "classic",

        modules: {

            Boot: true,

            Player: false,

            Combat: false,

            Inventory: false,

            Equipment: false,

            World: false,

            NPC: false,

            Quest: false,

            Save: false,

            UI: false,

            Network: false

        }

    };

})(window.TGRPG);