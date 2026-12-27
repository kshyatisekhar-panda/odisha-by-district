// The two backpackers, as SVG markup in map coordinates (images in public/travellers).
// He reads his map and looks up now and then; she points the way. Each moving part
// sits on its own hinge (see .point-arm, .head-b and .breathe in global.css).
// Kept as a string so Astro does not turn the SVG image tags into HTML ones.
export const travellersSvg = `<ellipse cx="692" cy="659" rx="80" ry="5" fill="#4a160b" opacity="0.32"></ellipse>

    <!-- He: body, then his head on a hinge at the neck -->
    <g transform="translate(607.6 490.7) scale(0.3975)">
      <image class="breathe" href="/travellers/man.webp" width="213" height="426"></image>
      <g transform="translate(112.6 46)">
        <g class="head-b">
          <g transform="scale(-1 1)">
            <image href="/travellers/man-head.webp" x="-43.2" y="-62" width="60" height="68"></image>
          </g>
        </g>
      </g>
    </g>

    <!-- She: body, then her pointing arm on a hinge at the shoulder -->
    <g transform="translate(717 494.9) scale(0.375)">
      <image class="breathe breathe-a" href="/travellers/woman.webp" width="143" height="440"></image>
      <g class="point-arm">
        <image href="/travellers/woman-arm.webp" x="-81" y="-10" width="50" height="62"></image>
        <path d="M24 82 C 12 70, -12 50, -34 36 C -40 32, -48 40, -44 48 C -26 62, -2 84, 8 98 Z" fill="#259182"></path>
        <path d="M6 96 C -4 82, -26 62, -44 48 C -42 54, -36 58, -30 62 C -14 74, 0 88, 8 98 Z" fill="#1d7569"></path>
      </g>
    </g>`;

/** The area of map coordinates the figures cover, for an SVG viewBox around them. */
export const travellersBox = { x: 586, y: 448, width: 226, height: 218 };
