function computeWater(heights) {
  var n = heights.length;
  if (n === 0) return { total: 0, waterAt: [] };

  var leftMax = [];
  var rightMax = [];
  leftMax[0] = heights[0];
  rightMax[n - 1] = heights[n - 1];

  for (var i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], heights[i]);
  }
  for (var i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], heights[i]);
  }

  var waterAt = [];
  var total = 0;
  for (var i = 0; i < n; i++) {
    waterAt[i] = Math.min(leftMax[i], rightMax[i]) - heights[i];
    total += waterAt[i];
  }

  return { total: total, waterAt: waterAt };
}

function renderSVG(heights, waterAt) {
  var n = heights.length;
  var maxH = 0;
  for (var i = 0; i < n; i++) {
    if (heights[i] > maxH) maxH = heights[i];
  }
  if (maxH === 0) maxH = 1;

  var vizWrap = document.getElementById('viz-wrap');
  var containerW = vizWrap.clientWidth || 600;
  var cellW = Math.floor((containerW - 50) / n);
  if (cellW < 20) cellW = 20;
  if (cellW > 50) cellW = 50;
  var cellH = cellW;

  var padLeft   = 36;
  var padTop    = 12;
  var padBottom = 28;
  var padRight  = 10;

  var svgW = padLeft + n * cellW + padRight;
  var svgH = padTop + maxH * cellH + padBottom;

  var BLOCK = '#F5C800';
  var WATER = '#29ABE2';
  var AIR   = '#f0f4f8';
  var GRID  = '#bbb';
  var LABEL = '#666';

  var svg = '<svg xmlns="http://www.w3.org/2000/svg"'
    + ' width="' + svgW + '" height="' + svgH + '"'
    + ' viewBox="0 0 ' + svgW + ' ' + svgH + '"'
    + ' style="display:block">';

  for (var row = 0; row < maxH; row++) {
    var level = maxH - row;
    var y = padTop + row * cellH;

    for (var col = 0; col < n; col++) {
      var x = padLeft + col * cellW;
      var fill;

      if (level <= heights[col]) {
        fill = BLOCK;
      } else if (level <= heights[col] + waterAt[col]) {
        fill = WATER;
      } else {
        fill = AIR;
      }

      svg += '<rect x="' + x + '" y="' + y + '"'
        + ' width="' + cellW + '" height="' + cellH + '"'
        + ' fill="' + fill + '"'
        + ' stroke="' + GRID + '" stroke-width="0.5"/>';
    }
  }

  for (var level = 1; level <= maxH; level++) {
    var row = maxH - level;
    var y = padTop + row * cellH + cellH / 2;
    svg += '<text x="' + (padLeft - 6) + '" y="' + y + '"'
      + ' text-anchor="end" dominant-baseline="middle"'
      + ' font-size="11" fill="' + LABEL + '" font-family="Arial">'
      + level + '</text>';
  }

  for (var col = 0; col < n; col++) {
    var x = padLeft + col * cellW + cellW / 2;
    var y = padTop + maxH * cellH + 16;
    svg += '<text x="' + x + '" y="' + y + '"'
      + ' text-anchor="middle"'
      + ' font-size="11" fill="' + LABEL + '" font-family="Arial">'
      + col + '</text>';
  }

  svg += '</svg>';
  return svg;
}

function parseInput(raw) {
  var cleaned = raw.replace(/[\[\]\s]/g, '');
  var parts = cleaned.split(',');
  var nums = [];
  for (var i = 0; i < parts.length; i++) {
    var val = Number(parts[i]);
    if (parts[i] === '' || isNaN(val)) throw new Error('Invalid input.');
    if (val < 0) throw new Error('Values must be >= 0.');
    nums.push(val);
  }
  return nums;
}

function run() {
  var errorEl  = document.getElementById('error-msg');
  var outputEl = document.getElementById('output-label');
  var vizWrap  = document.getElementById('viz-wrap');

  errorEl.textContent  = '';
  outputEl.textContent = '';
  vizWrap.innerHTML    = '';

  var raw = document.getElementById('arr-input').value.trim();
  var heights;

  try {
    heights = parseInput(raw);
  } catch (e) {
    errorEl.textContent = e.message;
    return;
  }

  var result = computeWater(heights);
  outputEl.textContent = 'Output: ' + result.total + ' Units';
  vizWrap.innerHTML = renderSVG(heights, result.waterAt);
}

document.getElementById('compute-btn').addEventListener('click', run);

document.getElementById('arr-input').addEventListener('keydown', function(e) {
  if (e.key === 'Enter') run();
});

window.addEventListener('load', run);

window.addEventListener('resize', function() {
  var raw = document.getElementById('arr-input').value.trim();
  try {
    var heights = parseInput(raw);
    var result  = computeWater(heights);
    document.getElementById('viz-wrap').innerHTML = renderSVG(heights, result.waterAt);
  } catch (e) {}
});