import {type ContainerBuilder, MediaGalleryBuilder, MediaGalleryItemBuilder, SeparatorBuilder, SeparatorSpacingSize} from "discord.js";
import {images} from "./images.ts";

export function footer(container: ContainerBuilder) {
    container.addSeparatorComponents(new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Large))
    container.addMediaGalleryComponents(
        new MediaGalleryBuilder()
            .addItems([
                new MediaGalleryItemBuilder()
                    .setURL(images.EMBED_FOOTER_GIVEAWAY)
            ])
    )
}