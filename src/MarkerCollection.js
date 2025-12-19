export class MarkerCollection {
    constructor(map) {
        this.map = map;
        this.markers = []; // { marker (google.maps.Marker), currentSize }
        this.size = 2.5;
        this.color = "green";
    }

    #createIcon() {
        const s = this.size * 2;
        const svg = `
          <svg xmlns="http://www.w3.org/2000/svg" width="${s}" height="${s}">
            <circle cx="${this.size}" cy="${this.size}"
                    r="${this.size - 1}" fill="${this.color}" />
          </svg>
        `;

        return {
            url: "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg),
            size: new google.maps.Size(s, s),
            anchor: new google.maps.Point(this.size, this.size),
        };
    }

    add(lat, lng) {
        const marker = new google.maps.Marker({
            position: { lat, lng },
            map: this.map,
            icon: this.#createIcon(),
        });

        this.markers.push(marker);
        return marker;
    }

    setColor(color) {
        this.color = color;
        const newIcon = this.#createIcon();
        for (const marker of this.markers) {
            marker.setIcon(newIcon);
        }
    }

    getColor() {
        return this.color;
    }

    setSize(size) {
        if (this.size === size) return;
        this.size = size;
        const newIcon = this.#createIcon();
        for (const marker of this.markers) {
            marker.setIcon(newIcon);
        }
    }

    getSize() {
        return this.size;
    }

    clear() {
        this.markers.forEach(m => m.setMap(null));
        this.markers = [];
    }
}