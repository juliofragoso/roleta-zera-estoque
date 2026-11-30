gdjs.telaResultadomegaCode = {};
gdjs.telaResultadomegaCode.localVariables = [];
gdjs.telaResultadomegaCode.idToCallbackMap = new Map();
gdjs.telaResultadomegaCode.GDNewSpriteObjects1= [];
gdjs.telaResultadomegaCode.GDNewSpriteObjects2= [];
gdjs.telaResultadomegaCode.GDNewTextObjects1= [];
gdjs.telaResultadomegaCode.GDNewTextObjects2= [];
gdjs.telaResultadomegaCode.GDtextPremioObjects1= [];
gdjs.telaResultadomegaCode.GDtextPremioObjects2= [];
gdjs.telaResultadomegaCode.GDnumerosortObjects1= [];
gdjs.telaResultadomegaCode.GDnumerosortObjects2= [];
gdjs.telaResultadomegaCode.GDbackObjects1= [];
gdjs.telaResultadomegaCode.GDbackObjects2= [];


gdjs.telaResultadomegaCode.mapOfGDgdjs_9546telaResultadomegaCode_9546GDbackObjects1Objects = Hashtable.newFrom({"back": gdjs.telaResultadomegaCode.GDbackObjects1});
gdjs.telaResultadomegaCode.eventsList0 = function(runtimeScene) {

{


let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.runtimeScene.sceneJustBegins(runtimeScene);
if (isConditionTrue_0) {
gdjs.copyArray(runtimeScene.getObjects("numerosort"), gdjs.telaResultadomegaCode.GDnumerosortObjects1);
gdjs.copyArray(runtimeScene.getObjects("textPremio"), gdjs.telaResultadomegaCode.GDtextPremioObjects1);
{for(var i = 0, len = gdjs.telaResultadomegaCode.GDtextPremioObjects1.length ;i < len;++i) {
    gdjs.telaResultadomegaCode.GDtextPremioObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().get("ultimoPremio")));
}
}
{for(var i = 0, len = gdjs.telaResultadomegaCode.GDnumerosortObjects1.length ;i < len;++i) {
    gdjs.telaResultadomegaCode.GDnumerosortObjects1[i].getBehavior("Text").setText(gdjs.evtTools.variable.getVariableString(runtimeScene.getGame().getVariables().getFromIndex(6)));
}
}
{runtimeScene.getGame().getVariables().getFromIndex(4).setNumber(1);
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mega", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(0).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic3", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(7).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic1", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(1).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "herois", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(2).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "mystic2", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(3).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "caos", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(4).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "naofoi", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(5).getAsNumber());
}
{gdjs.evtTools.storage.writeNumberInJSONFile("Quantidades", "fogo", runtimeScene.getGame().getVariables().getFromIndex(3).getChild(6).getAsNumber());
}
}

}


{

gdjs.copyArray(runtimeScene.getObjects("back"), gdjs.telaResultadomegaCode.GDbackObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.telaResultadomegaCode.mapOfGDgdjs_9546telaResultadomegaCode_9546GDbackObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "Espera2222", false);
}
}

}


};

gdjs.telaResultadomegaCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.telaResultadomegaCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadomegaCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadomegaCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadomegaCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadomegaCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadomegaCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadomegaCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadomegaCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadomegaCode.GDbackObjects1.length = 0;
gdjs.telaResultadomegaCode.GDbackObjects2.length = 0;

gdjs.telaResultadomegaCode.eventsList0(runtimeScene);
gdjs.telaResultadomegaCode.GDNewSpriteObjects1.length = 0;
gdjs.telaResultadomegaCode.GDNewSpriteObjects2.length = 0;
gdjs.telaResultadomegaCode.GDNewTextObjects1.length = 0;
gdjs.telaResultadomegaCode.GDNewTextObjects2.length = 0;
gdjs.telaResultadomegaCode.GDtextPremioObjects1.length = 0;
gdjs.telaResultadomegaCode.GDtextPremioObjects2.length = 0;
gdjs.telaResultadomegaCode.GDnumerosortObjects1.length = 0;
gdjs.telaResultadomegaCode.GDnumerosortObjects2.length = 0;
gdjs.telaResultadomegaCode.GDbackObjects1.length = 0;
gdjs.telaResultadomegaCode.GDbackObjects2.length = 0;


return;

}

gdjs['telaResultadomegaCode'] = gdjs.telaResultadomegaCode;
