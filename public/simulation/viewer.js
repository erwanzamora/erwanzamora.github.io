// 2D simulation page: interface only, after the Ludwig viewer. The solver is not connected
// yet; send() is where its commands will go, and drawFrame()/pushForces() where its frames
// and force telemetry will come in.
(function () {
  'use strict';
  var root = document.getElementById('sim');
  var flow = document.getElementById('sim-flow');
  if (!root || !flow || !flow.getContext) return;

  var ctx = flow.getContext('2d');
  var legend = document.getElementById('sim-legend').getContext('2d');
  var plot = document.getElementById('sim-plot');
  var status = document.getElementById('sim-status');
  var diverging = (root.getAttribute('data-diverging') || '').split(' ');
  var running = false;

  // Colour maps as a few stops, interpolated linearly.
  var MAPS = {
    viridis: [[68, 1, 84], [59, 82, 139], [33, 145, 140], [94, 201, 98], [253, 231, 37]],
    coolwarm: [[59, 76, 192], [141, 176, 254], [221, 221, 221], [244, 154, 123], [180, 4, 38]],
    grey: [[20, 20, 20], [235, 235, 235]]
  };

  function colour(map, s) {
    var stops = MAPS[map] || MAPS.viridis;
    var x = Math.max(0, Math.min(1, s)) * (stops.length - 1);
    var i = Math.min(Math.floor(x), stops.length - 2);
    var f = x - i;
    var c = stops[i].map(function (v, k) { return Math.round(v + f * (stops[i + 1][k] - v)); });
    return 'rgb(' + c.join(',') + ')';
  }

  function input(name) { return document.getElementById('sim-' + name); }

  function value(name) {
    var el = input(name);
    return el.type === 'checkbox' ? el.checked : el.type === 'range' || el.type === 'number' ? parseFloat(el.value) : el.value;
  }

  function send(command, data) {
    // Future solver connection: one message per command, as in Ludwig's command stream.
    status.textContent = root.getAttribute('data-status') + ' · ' + command + (data !== undefined ? ' = ' + data : '');
  }

  // Body outline: superellipse |x/a|^n + |y/b|^n = 1, turned by the incidence.
  function drawBody(w, h) {
    var a = value('a') * h, b = value('b') * h, n = value('n');
    var cx = value('x') * w, cy = (1 - value('y')) * h;
    // Positive incidence lifts the leading edge (left, facing the flow); the canvas y axis points down.
    var t = value('incidence') * Math.PI / 180;
    ctx.beginPath();
    for (var k = 0; k <= 180; k++) {
      var th = 2 * Math.PI * k / 180, c = Math.cos(th), s = Math.sin(th);
      var x = a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n);
      var y = b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n);
      var px = cx + x * Math.cos(t) - y * Math.sin(t), py = cy + x * Math.sin(t) + y * Math.cos(t);
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fillStyle = '#555a62';
    ctx.fill();
  }

  function drawFrame() {
    var w = flow.width, h = flow.height, map = value('cmap');
    // No flow yet: the background shows the middle of the colour map.
    ctx.fillStyle = colour(map, diverging.indexOf(value('field')) >= 0 ? 0.5 : 0);
    ctx.fillRect(0, 0, w, h);
    drawBody(w, h);
  }

  function drawLegend() {
    var w = legend.canvas.width, map = value('cmap');
    for (var i = 0; i < w; i++) {
      legend.fillStyle = colour(map, i / (w - 1));
      legend.fillRect(i, 0, 1, legend.canvas.height);
    }
    document.getElementById('sim-legend-min').textContent = value('auto') ? '–' : value('min');
    document.getElementById('sim-legend-max').textContent = value('auto') ? '–' : value('max');
  }

  function drawPlot() {
    var p = plot.getContext('2d'), w = plot.width, h = plot.height;
    var ink = getComputedStyle(plot).color;
    p.clearRect(0, 0, w, h);
    p.strokeStyle = ink;
    p.globalAlpha = 0.5;
    p.beginPath();
    p.moveTo(40, 10); p.lineTo(40, h - 20); p.lineTo(w - 10, h - 20);
    p.moveTo(40, (h - 10) / 2); p.lineTo(w - 10, (h - 10) / 2);
    p.stroke();
    p.globalAlpha = 1;
  }

  function redraw() {
    drawFrame();
    drawLegend();
  }

  root.addEventListener('input', function (e) {
    var el = e.target;
    if (el.type === 'range') {
      document.getElementById(el.id + '-value').textContent = el.value + (el.getAttribute('data-unit') || '');
    }
    if (el.name === 'auto') {
      input('min').disabled = input('max').disabled = el.checked;
    }
    send(el.name, el.type === 'checkbox' ? el.checked : el.value);
    redraw();
  });
  root.addEventListener('change', function () { redraw(); });

  root.addEventListener('click', function (e) {
    var command = e.target.getAttribute && e.target.getAttribute('data-command');
    if (!command) return;
    if (command === 'play') {
      running = !running;
      e.target.textContent = root.getAttribute(running ? 'data-pause' : 'data-play');
      send(running ? 'play' : 'pause');
    } else if (command === 'snapshot') {
      var link = document.createElement('a');
      link.download = 'simulation.png';
      link.href = flow.toDataURL('image/png');
      link.click();
    } else {
      send(command);
    }
  });

  var sets = root.querySelectorAll('fieldset');
  for (var i = 0; i < sets.length; i++) sets[i].disabled = false;
  redraw();
  drawPlot();
})();
