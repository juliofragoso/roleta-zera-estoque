gdjs.EsperaCode = {};
gdjs.EsperaCode.localVariables = [];
gdjs.EsperaCode.idToCallbackMap = new Map();
gdjs.EsperaCode.GDBGObjects1= [];
gdjs.EsperaCode.GDBGObjects2= [];
gdjs.EsperaCode.GDCardObjects1= [];
gdjs.EsperaCode.GDCardObjects2= [];
gdjs.EsperaCode.GDtouchONObjects1= [];
gdjs.EsperaCode.GDtouchONObjects2= [];
gdjs.EsperaCode.GDCarouselObjects1= [];
gdjs.EsperaCode.GDCarouselObjects2= [];


gdjs.EsperaCode.eventsList0 = function(runtimeScene) {

};gdjs.EsperaCode.userFunc0x9f4528 = function GDJSInlineCode(runtimeScene) {
"use strict";
// ======================================================
// CAROUSEL ENGINE V1.0
// BLOCO 1 - Inicialização
// ======================================================

const cards = runtimeScene.getObjects("Card");

// Ordena os cards pelo índice
cards.sort((a, b) => {
    return (
        a.getVariables().get("Indice").getAsNumber() -
        b.getVariables().get("Indice").getAsNumber()
    );
});

// Guarda o índice dentro do próprio objeto
for (const card of cards) {
    card.indice =
        card.getVariables()
            .get("Indice")
            .getAsNumber();
    // Define a animação apenas uma vez
    card.setAnimation(card.indice);
}

globalThis.carousel = {
    //==================================================
    // DADOS
    //==================================================
    cards,
    scrollPosition: 5,
    velocity: 0,
    dragging: false,
    lastMouseX: 0,
    clickDistance: 0,
    enabled: true,
    mouseWasDown: false,
    mouseReleased: false,
    mousePressed: false,

    //==================================================
    // CONFIGURAÇÃO
    //==================================================
    config: {
        centerX: 220,
        centerY: 660,
        spacing: 640,
        inertia: 0.90,
        snapSpeed: 0.18,
        perspective: 0.82,
        centerScale: 1.00,
        sideScale: 0.72,
        centerOpacity: 255,
        sideOpacity: 40,
        verticalOffset: 25,
        rotation: 8
    },

    //==================================================
    // API
    //==================================================

    getTotalCards() {
        return this.cards.length;
    },

    getCurrentIndex() {
        const total = this.getTotalCards();
        return (
            (
                Math.round(this.scrollPosition) % total
            ) + total
        ) % total;
    },

    getCurrentCard() {
        return this.cards[
            this.getCurrentIndex()
        ];
    },

    next() {
        this.scrollPosition++;
    },

    previous() {
        this.scrollPosition--;
    },

    goTo(index) {
        const total =
            this.getTotalCards();
        this.scrollPosition =
            (
                (index % total)
                +
                total
            )
            %
            total;
    },

    //==================================================
    // MATEMÁTICA
    //==================================================

    circularDistance(a, b) {
        const total =
            this.getTotalCards();
        let d = a - b;
        if (d > total / 2)
            d -= total;
        if (d < -total / 2)
            d += total;
        return d;
    },

    //==================================================
    // RENDERIZAÇÃO
    //==================================================
    render() {
        const cfg = this.config;
        const total = this.getTotalCards();
        for (let i = 0; i < total; i++) {
            const card = this.cards[i];
            const d =
                this.circularDistance(
                    i,
                    this.scrollPosition
                );
            // ----------------------------
            // Posição Horizontal
            // ----------------------------
            const x =
                cfg.centerX +
                d * cfg.spacing *
                cfg.perspective;
            // ----------------------------
            // Curva Vertical
            // ----------------------------
            const y =
                cfg.centerY +
                (1 - Math.cos(d * 0.45))
                * 90;
            card.setPosition(x, y);
            // ----------------------------
            // Escala
            // ----------------------------
            const scale =
                cfg.centerScale -
                Math.min(
                    Math.abs(d) * 0.18,
                    cfg.centerScale - cfg.sideScale
                );
            card.setScale(scale);
            // ----------------------------
            // Rotação
            // ----------------------------
            card.setAngle(
                -d *
                cfg.rotation
            );
            // ----------------------------
            // Opacidade
            // ----------------------------
            const opacity =
                Math.max(
                    cfg.sideOpacity,
                    cfg.centerOpacity -
                    Math.abs(d) * 120
                );
            card.setOpacity(opacity);
            // ----------------------------
            // Profundidade
            // ----------------------------
            card.setZOrder(
                Math.round(
                    1000 -
                    Math.abs(d) * 100
                )
            );

        }

    },

    //==================================================
    // SNAP
    //==================================================
    snap() {
        const alvo =
            Math.round(
                this.scrollPosition
            );

        this.scrollPosition +=
            (
                alvo -
                this.scrollPosition
            ) *
            this.config.snapSpeed;
    },

    //==================================================
    // INPUT
    //==================================================

    input() {
        if (!this.enabled) return;
        const mouseX = gdjs.evtTools.input.getCursorX(runtimeScene);
        const mouseY = gdjs.evtTools.input.getCursorY(runtimeScene);
        const mouseDown =
            gdjs.evtTools.input.isMouseButtonPressed(
                runtimeScene,
                "Left"
            );
        // Detecta início e fim do clique
        this.mousePressed =
            !this.mouseWasDown && mouseDown;
        this.mouseReleased =
            this.mouseWasDown && !mouseDown;
        this.mouseWasDown = mouseDown;
        if (mouseDown) {
            if (!this.dragging) {
                this.dragging = true;
                this.lastMouseX = mouseX;
                this.velocity = 0;
                this.clickDistance = 0;
            } else {
                const dx = mouseX - this.lastMouseX;
                this.lastMouseX = mouseX;
                this.clickDistance += Math.abs(dx);
                this.scrollPosition -= dx / this.config.spacing;
                this.velocity = -(dx / this.config.spacing);
            }
        } else {
            this.dragging = false;
        }
    },

    //==================================================
    // FÍSICA
    //==================================================

    physics() {

    const total = this.getTotalCards();
    if (!this.dragging) {
        // Continua com a inércia
        this.scrollPosition += this.velocity;
        this.velocity *= this.config.inertia;
        // Snap sempre ativo
        const target = Math.round(this.scrollPosition);
        this.scrollPosition +=
            (target - this.scrollPosition)
            * this.config.snapSpeed;
    }
    while (this.scrollPosition < 0)
        this.scrollPosition += total;
    while (this.scrollPosition >= total)
        this.scrollPosition -= total;
    },

    //==================================================
    // UPDATE
    //==================================================

    update() {
        this.input();
        this.physics();
        this.render();
        this.click();
    },

    //==================================================
    // CLIQUE
    //==================================================
    click() {
        if (this.dragging)
            return;
        if (!this.mouseReleased)
            return;
        if (this.clickDistance > 15)
            return;
        const card = this.getCurrentCard();
        if (!card)
            return;
        const mouseX =
            gdjs.evtTools.input.getCursorX(runtimeScene);
        const mouseY =
            gdjs.evtTools.input.getCursorY(runtimeScene);
        const left = card.getX();

        const top = card.getY();

        const right =
            left + card.getWidth() * card.getScaleX();

        const bottom =
            top + card.getHeight() * card.getScaleY();

        if (
            mouseX >= left &&
            mouseX <= right &&
            mouseY >= top &&
            mouseY <= bottom
        ) {

            this.openCurrent();

        }

    },

    //==================================================
    // ABRIR CARD ATUAL
    //==================================================

    openCurrent() {
        const card = this.getCurrentCard();
        if (!card)
            return;
        // Guarda onde o carrossel estava
        runtimeScene.getGame().getVariables()
            .get("CarouselPosition")
            .setNumber(this.scrollPosition);

        const sceneName =
            card.getVariables()
                .get("Scene")
                .getAsString();

        if (sceneName !== "") {
            gdjs.evtTools.runtimeScene.replaceScene(
                runtimeScene,
                sceneName,
                false
            );
        }
    },

    //==================================================
    // RESTAURA POSIÇÃO
    //==================================================

    restorePosition() {
        const value =
            runtimeScene.getGame()
                .getVariables()
                .get("CarouselPosition")
                .getAsNumber();
        if (value >= 0)
            this.scrollPosition = value;
    }
};

};
gdjs.EsperaCode.eventsList1 = function(runtimeScene) {

{


gdjs.EsperaCode.userFunc0x9f4528(runtimeScene);

}


};gdjs.EsperaCode.userFunc0xc7f9a8 = function GDJSInlineCode(runtimeScene) {
"use strict";
if (globalThis.carousel) {
    globalThis.carousel.update();
}
};
gdjs.EsperaCode.eventsList2 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Carousel"), gdjs.EsperaCode.GDCarouselObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EsperaCode.GDCarouselObjects1.length;i<l;++i) {
    if ( gdjs.EsperaCode.GDCarouselObjects1[i].getBehavior("Arrastável").isDragged() ) {
        isConditionTrue_0 = true;
        gdjs.EsperaCode.GDCarouselObjects1[k] = gdjs.EsperaCode.GDCarouselObjects1[i];
        ++k;
    }
}
gdjs.EsperaCode.GDCarouselObjects1.length = k;
if (isConditionTrue_0) {
/* Reuse gdjs.EsperaCode.GDCarouselObjects1 */
gdjs.copyArray(runtimeScene.getObjects("touchON"), gdjs.EsperaCode.GDtouchONObjects1);
{for(var i = 0, len = gdjs.EsperaCode.GDtouchONObjects1.length ;i < len;++i) {
    gdjs.EsperaCode.GDtouchONObjects1[i].getBehavior("Text").setText("Arrastando");
}
}
{for(var i = 0, len = gdjs.EsperaCode.GDCarouselObjects1.length ;i < len;++i) {
    gdjs.EsperaCode.GDCarouselObjects1[i].setX(540);
}
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("Carousel"), gdjs.EsperaCode.GDCarouselObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
for (var i = 0, k = 0, l = gdjs.EsperaCode.GDCarouselObjects1.length;i<l;++i) {
    if ( gdjs.EsperaCode.GDCarouselObjects1[i].getBehavior("Arrastável").wasJustDropped() ) {
        isConditionTrue_0 = true;
        gdjs.EsperaCode.GDCarouselObjects1[k] = gdjs.EsperaCode.GDCarouselObjects1[i];
        ++k;
    }
}
gdjs.EsperaCode.GDCarouselObjects1.length = k;
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("touchON"), gdjs.EsperaCode.GDtouchONObjects1);
{for(var i = 0, len = gdjs.EsperaCode.GDtouchONObjects1.length ;i < len;++i) {
    gdjs.EsperaCode.GDtouchONObjects1[i].getBehavior("Text").setText("Solto");
}
}
}

}


{


gdjs.EsperaCode.eventsList0(runtimeScene);
}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {

{ //Subevents
gdjs.EsperaCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


gdjs.EsperaCode.userFunc0xc7f9a8(runtimeScene);

}


};

gdjs.EsperaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.EsperaCode.GDBGObjects1.length = 0;
gdjs.EsperaCode.GDBGObjects2.length = 0;
gdjs.EsperaCode.GDCardObjects1.length = 0;
gdjs.EsperaCode.GDCardObjects2.length = 0;
gdjs.EsperaCode.GDtouchONObjects1.length = 0;
gdjs.EsperaCode.GDtouchONObjects2.length = 0;
gdjs.EsperaCode.GDCarouselObjects1.length = 0;
gdjs.EsperaCode.GDCarouselObjects2.length = 0;

gdjs.EsperaCode.eventsList2(runtimeScene);
gdjs.EsperaCode.GDBGObjects1.length = 0;
gdjs.EsperaCode.GDBGObjects2.length = 0;
gdjs.EsperaCode.GDCardObjects1.length = 0;
gdjs.EsperaCode.GDCardObjects2.length = 0;
gdjs.EsperaCode.GDtouchONObjects1.length = 0;
gdjs.EsperaCode.GDtouchONObjects2.length = 0;
gdjs.EsperaCode.GDCarouselObjects1.length = 0;
gdjs.EsperaCode.GDCarouselObjects2.length = 0;


return;

}

gdjs['EsperaCode'] = gdjs.EsperaCode;
