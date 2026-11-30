gdjs.RL_45tamarineiraCode = {};
gdjs.RL_45tamarineiraCode.localVariables = [];
gdjs.RL_45tamarineiraCode.idToCallbackMap = new Map();
gdjs.RL_45tamarineiraCode.GDroletaObjects1= [];
gdjs.RL_45tamarineiraCode.GDroletaObjects2= [];
gdjs.RL_45tamarineiraCode.GDroletaObjects3= [];
gdjs.RL_45tamarineiraCode.GDpinoObjects1= [];
gdjs.RL_45tamarineiraCode.GDpinoObjects2= [];
gdjs.RL_45tamarineiraCode.GDpinoObjects3= [];
gdjs.RL_45tamarineiraCode.GDbg2Objects1= [];
gdjs.RL_45tamarineiraCode.GDbg2Objects2= [];
gdjs.RL_45tamarineiraCode.GDbg2Objects3= [];
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects1= [];
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects2= [];
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects3= [];


gdjs.RL_45tamarineiraCode.mapOfGDgdjs_9546RL_959545tamarineiraCode_9546GDbt_95959595GIRAROLETAObjects1Objects = Hashtable.newFrom({"bt_GIRAROLETA": gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects1});
gdjs.RL_45tamarineiraCode.eventsList0 = function(runtimeScene) {

};gdjs.RL_45tamarineiraCode.eventsList1 = function(runtimeScene) {

{


let stopDoWhile_0 = false;
do {
let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(3).getChild(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber()).getAsNumber() <= 0);
}
if (isConditionTrue_0) {
let isConditionTrue_0 = false;
if (true) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(gdjs.randomInRange(0, 5));
}

{ //Subevents: 
gdjs.RL_45tamarineiraCode.eventsList0(runtimeScene);} //Subevents end.
}
} else stopDoWhile_0 = true; 
} while (!stopDoWhile_0);

}


{


let isConditionTrue_0 = false;
{
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber()).sub(1);
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
}

}


};gdjs.RL_45tamarineiraCode.eventsList2 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).setNumber(0);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).setNumber(200);
}
{runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).setNumber(0);
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("bt_GIRAROLETA"), gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.RL_45tamarineiraCode.mapOfGDgdjs_9546RL_959545tamarineiraCode_9546GDbt_95959595GIRAROLETAObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
{isConditionTrue_0 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 0);
}
}
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(6).setNumber(gdjs.randomInRange(0, 5));
}

{ //Subevents
gdjs.RL_45tamarineiraCode.eventsList1(runtimeScene);} //End of subevents
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 5);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "premio10", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 4);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "premio60", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 3);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "premio60", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 2);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "premio20", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 1);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "premio60", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() <= 0.001);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(6).getAsNumber() == 0);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
{runtimeScene.getGame().getVariables().getFromIndex(1).setNumber(5);
}
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "telaResultadomega", false);
}
}

}


{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
{let isConditionTrue_1 = false;
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(4).getAsNumber() == 1);
}
if (isConditionTrue_1) {
isConditionTrue_1 = false;
{isConditionTrue_1 = (runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() > 0.001);
}
}
isConditionTrue_0 = isConditionTrue_1;
}
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("roleta"), gdjs.RL_45tamarineiraCode.GDroletaObjects1);
{runtimeScene.getGame().getVariables().getFromIndex(1).sub(runtimeScene.getGame().getVariables().getFromIndex(0).getAsNumber());
}
{for(var i = 0, len = gdjs.RL_45tamarineiraCode.GDroletaObjects1.length ;i < len;++i) {
    gdjs.RL_45tamarineiraCode.GDroletaObjects1[i].setAngle((gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(1)) * 360) + (60 * (gdjs.evtTools.variable.getVariableNumber(runtimeScene.getGame().getVariables().getFromIndex(6)))));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(0).setNumber(runtimeScene.getGame().getVariables().getFromIndex(1).getAsNumber() * 0.02);
}
}

}


};

gdjs.RL_45tamarineiraCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.RL_45tamarineiraCode.GDroletaObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDroletaObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDroletaObjects3.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects3.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects1.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects2.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects3.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects3.length = 0;

gdjs.RL_45tamarineiraCode.eventsList2(runtimeScene);
gdjs.RL_45tamarineiraCode.GDroletaObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDroletaObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDroletaObjects3.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDpinoObjects3.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects1.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects2.length = 0;
gdjs.RL_45tamarineiraCode.GDbg2Objects3.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects1.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects2.length = 0;
gdjs.RL_45tamarineiraCode.GDbt_9595GIRAROLETAObjects3.length = 0;


return;

}

gdjs['RL_45tamarineiraCode'] = gdjs.RL_45tamarineiraCode;
