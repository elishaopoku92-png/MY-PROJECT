AFRAME.registerComponent("vertical-controls", {
  schema: {
    upKey: { type: "string", default: "KeyZ" },
    downKey: { type: "string", default: "KeyX" },
    speed: { type: "number", default: 7 }
  },
  init: function () {
    this.keys = {};
    this.onKeyDown = this.onKeyDown.bind(this);
    this.onKeyUp = this.onKeyUp.bind(this);
    window.addEventListener("keydown", this.onKeyDown);
    window.addEventListener("keyup", this.onKeyUp);
  },
  onKeyDown: function (event) {
    this.keys[event.code] = true;
  },
  onKeyUp: function (event) {
    this.keys[event.code] = false;
  },
  tick: function (_time, deltaMs) {
    if (!deltaMs) {
      return;
    }
    var dir = 0;
    if (this.keys[this.data.upKey]) {
      dir += 1;
    }
    if (this.keys[this.data.downKey]) {
      dir -= 1;
    }
    if (!dir) {
      return;
    }
    this.el.object3D.position.y += dir * this.data.speed * (deltaMs / 1000);
  },
  remove: function () {
    window.removeEventListener("keydown", this.onKeyDown);
    window.removeEventListener("keyup", this.onKeyUp);
  }
});
