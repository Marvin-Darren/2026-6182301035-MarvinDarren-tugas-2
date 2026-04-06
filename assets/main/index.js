System.register("chunks:///_virtual/Bird.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(e){var t,o,n,i,r,l,s,c,a,p,u;return{setters:[function(e){t=e.applyDecoratedDescriptor,o=e.inheritsLoose,n=e.initializerDefineProperty,i=e.assertThisInitialized},function(e){r=e.cclegacy,l=e._decorator,s=e.SpriteFrame,c=e.Collider2D,a=e.Contact2DType,p=e.Sprite,u=e.Component}],execute:function(){var v,h,g,d,f;r._RF.push({},"ccdbesM1FpAr6dqxO1k9w1f","Bird",void 0);var m=l.ccclass,C=l.property;e("Bird",(v=m("Bird"),h=C({type:[s]}),v((f=t((d=function(e){function t(){for(var t,o=arguments.length,r=new Array(o),l=0;l<o;l++)r[l]=arguments[l];return t=e.call.apply(e,[this].concat(r))||this,n(t,"spriteLevels",f,i(t)),t.listToRemove=[],t.level=0,t}o(t,e);var r=t.prototype;return r.start=function(){console.log("hi");var e=this.getComponent(c);e&&(e.on(a.BEGIN_CONTACT,this.onBeginContact,this),e.on(a.END_CONTACT,this.onEndContact,this))},r.onBeginContact=function(e,o,n){if(console.log("Kontak terdeteksi!"),e.group==o.group){console.log("Group cocok: "+e.group);var i=e.node.getComponent(t),r=o.node.getComponent(t);i&&r&&i.level==r.level&&(this.levelUp(),this.listToRemove.push(o.node))}},r.onEndContact=function(e,t,o){console.log("onEndContact")},r.levelUp=function(){this.level++,this.gantiGambar(),console.log("level: "+this.level)},r.gantiGambar=function(){var e=this.getComponent(p);this.spriteLevels[this.level]&&(e.spriteFrame=this.spriteLevels[this.level])},r.update=function(e){for(var t=0;t<this.listToRemove.length;t++)this.listToRemove[t].active=!1;this.listToRemove=[]},t}(u)).prototype,"spriteLevels",[h],{configurable:!0,enumerable:!0,writable:!0,initializer:function(){return[]}}),g=d))||g));r._RF.pop()}}}));

System.register("chunks:///_virtual/GameController.ts",["./rollupPluginModLoBabelHelpers.js","cc"],(function(t){var o,e,n,i,r,a,c,s,l,p,u,d,h,y,v;return{setters:[function(t){o=t.applyDecoratedDescriptor,e=t.inheritsLoose,n=t.initializerDefineProperty,i=t.assertThisInitialized},function(t){r=t.cclegacy,a=t._decorator,c=t.Node,s=t.find,l=t.input,p=t.Input,u=t.RigidBody2D,d=t.ERigidBody2DType,h=t.tween,y=t.Vec3,v=t.Component}],execute:function(){var T,f,g,m,C;r._RF.push({},"19721ezRxRIhK8YRDeJRyPG","GameController",void 0);var b=a.ccclass,R=a.property;t("GameController",(T=b("GameController"),f=R({type:c}),T((C=o((m=function(t){function o(){for(var o,e=arguments.length,r=new Array(e),a=0;a<e;a++)r[a]=arguments[a];return o=t.call.apply(t,[this].concat(r))||this,n(o,"bird",C,i(o)),o}e(o,t);var r=o.prototype;return r.start=function(){this.bird=s("Canvas/Bird"),l.on(p.EventType.TOUCH_START,this.onTouchStart,this),l.on(p.EventType.TOUCH_MOVE,this.onTouchStart,this),l.on(p.EventType.TOUCH_END,this.onTouchStart,this)},r.onTouchStart=function(t){console.log(t.getUILocation());var o=t.getUILocation();this.bird.setWorldPosition(o.x,o.y,0),this.bird.getComponent(u).type=d.Dynamic,this.bird.getComponent(u).wakeUp()},r.moveToX=function(t,o,e){void 0===e&&(e=.5);var n=t.worldPosition.clone();h(t).to(e,{worldPosition:new y(o,n.y,n.z)}).start()},r.update=function(t){},o}(v)).prototype,"bird",[f],{configurable:!0,enumerable:!0,writable:!0,initializer:null}),g=m))||g));r._RF.pop()}}}));

System.register("chunks:///_virtual/main",["./Bird.ts","./GameController.ts"],(function(){return{setters:[null,null],execute:function(){}}}));

(function(r) {
  r('virtual:///prerequisite-imports/main', 'chunks:///_virtual/main'); 
})(function(mid, cid) {
    System.register(mid, [cid], function (_export, _context) {
    return {
        setters: [function(_m) {
            var _exportObj = {};

            for (var _key in _m) {
              if (_key !== "default" && _key !== "__esModule") _exportObj[_key] = _m[_key];
            }
      
            _export(_exportObj);
        }],
        execute: function () { }
    };
    });
});