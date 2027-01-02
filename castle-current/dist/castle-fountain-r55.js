/* R55 — mount the existing painted fountain on the hall's visible tiled floor.
   The same scene entity keeps its original hit region, action, voice and quest. */
(() => {
  'use strict';
  if (!window.CastlePlaytestR34 || window.CastleFountainR55) return;

  // Home is the original ballroom in the map. The old 56% anchor was on the
  // balustrade above the floor (at ~60%). The new anchor leaves a clear walk-
  // able band behind the base and an open dance floor in front of it.
  // The slight move right also avoids hiding the fountain behind the heroine.
  const layout = Object.freeze({ x: 67, floorY: 76, height: 24 });
  const scene = BUILTIN.rooms.find(r => r.id === 'home');
  const spec = scene?.props?.find(item => item[0] === 'fountain');
  if (spec) {
    spec[1] = layout.x;
    spec[2] = layout.floorY;
    spec[3] = layout.height;
  }

  if (typeof chapters !== 'undefined') {
    const clue = chapters.find(r => r.id === 'home')?.clues?.find(item => item[0] === 'fountain');
    if (clue) { clue[1] = layout.x; clue[2] = layout.floorY - 10; }
  }

  function paintedFountain(node) {
    return node?.querySelector('.piece > img.paintProp[src*="6e3782e130453eb3c9fcaeb30a101fcb514f9c5b750cf5714b828b68f2866da1"]');
  }

  function mountWater(node) {
    const piece = node.querySelector('.piece');
    if (!piece || !paintedFountain(node) || piece.querySelector('.fountainWaterR55')) return;
    // The animation is a lightly moving highlight along the artist's water
    // arcs and two tiny concentric basin ripples, not a second fountain sprite.
    const wrap = document.createElement('span');
    wrap.className = 'fountainWaterR55';
    wrap.setAttribute('aria-hidden', 'true');
    wrap.innerHTML = '<svg viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet" focusable="false"><g class="fountainTrickleR55"><path d="M37 15Q29 19 30 33"/><path d="M63 15Q71 19 70 33"/><path d="M25 37Q21 39 21 62"/><path d="M33 40Q31 43 32 65"/><path d="M75 37Q79 39 79 62"/><path d="M67 40Q69 43 68 65"/></g><g class="fountainBasinR55"><ellipse cx="22" cy="63" rx="3.3" ry="1.3"/><ellipse cx="78" cy="63" rx="3.3" ry="1.3"/><ellipse cx="33" cy="66" rx="3.3" ry="1.2"/><ellipse cx="67" cy="66" rx="3.3" ry="1.2"/></g></svg>';
    for (const [x,y,dx,dy,speed,delay] of [[37,15,-850,620,.82,-.15],[63,15,850,620,.82,-.51],[25,37,-550,1040,1.08,-.28],[33,40,-140,1040,1.12,-.49],[75,37,550,1040,1.08,-.75],[67,40,140,1040,1.12,-.94]]) {
      const drop=document.createElement('i');drop.className='fountainDropR106';
      for(const [key,val] of Object.entries({x:x+'%',y:y+'%',dx:dx+'%',dy:dy+'%',speed:speed+'s',delay:delay+'s'}))drop.style.setProperty('--'+key,val);
      wrap.append(drop);
    }
    piece.append(wrap);
  }

  function imageFloorY() {
    const st = stage.getBoundingClientRect();
    const bg = stage.querySelector('.art > .paintBackdrop, .art > .custom');
    if (!st.height || !bg?.naturalWidth || !bg?.naturalHeight) return layout.floorY;
    const rect = bg.getBoundingClientRect();
    const style = getComputedStyle(bg);
    const fit = style.objectFit;
    let h = rect.height;
    if (fit === 'cover' || fit === 'contain') {
      const ratio = fit === 'contain'
        ? Math.min(rect.width / bg.naturalWidth, rect.height / bg.naturalHeight)
        : Math.max(rect.width / bg.naturalWidth, rect.height / bg.naturalHeight);
      h = bg.naturalHeight * ratio;
    }
    const position = style.objectPosition.split(' ')[1] || '50%';
    const offset = position === 'top' ? 0 : position === 'bottom' ? 1 :
      position.endsWith('%') ? (+position.slice(0, -1) || 0) / 100 : .5;
    const artTop = rect.top + (rect.height - h) * offset;
    const floor = (artTop + h * layout.floorY / 100 - st.top) / st.height * 100;
    return Math.max(69, Math.min(81, floor));
  }

  function sync() {
    if (!stage?.isConnected || stage.dataset.room !== 'home') return;
    const node = stage.querySelector('.entity[data-word="fountain"]');
    if (!node) return;
    const y = imageFloorY();
    // A prior saved prop coordinate can still be the old floating location.
    // Correct only the scene instance, without overwriting player saves.
    at(node, layout.x, y);
    node.style.setProperty('--h', layout.height + '%');
    node.dataset.fountainGrounded = 'r55';
    mountWater(node);
  }

  // Put the existing Nature Surprises effect exactly in the large basin.
  // Leave the native tap/voice/quest and preferences untouched.
  const priorFx = fromNode;
  fromNode = function(node, type) {
    if (stage?.dataset?.room === 'home' && node?.dataset?.fountainGrounded === 'r55' &&
        window.CastleNatureSurprisesR16) {
      if (prefs.natureSurprises === false) return;
      const st = stage.getBoundingClientRect(), im = paintedFountain(node);
      const b = (im || node).getBoundingClientRect();
      if (st.width && st.height) {
        const scale = im?.naturalWidth ? Math.min(b.width / im.naturalWidth, b.height / im.naturalHeight) : 1;
        const drawnHeight = im?.naturalHeight ? im.naturalHeight * scale : b.height;
        const top = b.top + (b.height - drawnHeight) / 2;
        window.CastleNatureSurprisesR16.at(stage, {
          x: (b.left + b.width / 2 - st.left) / st.width * 100,
          y: (top + drawnHeight * .644 - st.top) / st.height * 100
        }, 'water', false);
      }
      return;
    }
    return priorFx.apply(this, arguments);
  };

  let lastNode = null;
  new MutationObserver(() => {
    const n = stage.querySelector('.entity[data-word="fountain"]');
    if (n !== lastNode) {
      lastNode = n;
      if (n) {
        sync();
        const bg = stage.querySelector('.art > .paintBackdrop, .art > .custom');
        if (bg && !bg.complete) bg.addEventListener('load', sync, {once:true});
      }
    }
  }).observe(stage, {childList:true, attributes:true, attributeFilter:['data-room']});
  addEventListener('resize', sync);
  // Theme changes replace backdrop src without re-creating props.
  stage.addEventListener('load', e => {
    if (e.target?.matches?.('.art > .paintBackdrop,.art > .custom')) sync();
  }, true);
  sync();
  window.CastleFountainR55 = Object.freeze({layout, sync});
})();
