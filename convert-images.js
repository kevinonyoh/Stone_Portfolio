import sharp from "sharp";

const inputPath = "public/assets/Images/blog2.svg";
const outputPath = "public/assets/Images/blog2.webp";

sharp(inputPath)
  .webp({ quality: 80 }) 
  .toFile(outputPath)
  .then(() => console.log("Converted!"))
  .catch((err) => console.error(err));

//RUN: node convert-images.js


/*Copy-Item -Recurse -Path . -Destination ..\stones_portfolio_backup -Exclude .git

# Remove Git history and start fresh
Remove-Item -Recurse -Force .git

# Reinitialize
git init
git add .
git commit -m "Initial commit with optimized assets"

# Reconnect to GitHub and force push
git remote add origin https://github.com/Shenixo/stones_portfolio.git
git branch -M main
git push -u origin main --force */