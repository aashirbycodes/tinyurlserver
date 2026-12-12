import { URLs } from "../Models/url.js";

export const RedirectURL = async (req, res) => {
    const { shortId } = req.params;
    try {
        const resUrls = await URLs.find({ shortId: shortId });
        const elements = resUrls[0];
        res.redirect(elements.longUrl);
    } catch (err) {
        res.status(500).json({
            ok: false,
            err: err
        });
    }
};