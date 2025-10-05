import { QRCodeSVG } from "qrcode.react";
import { Download, Leaf } from "lucide-react";
import { Button } from "@/components/ui/button";
import { menuData } from "@/data/menuData";

const Menu = () => {
  const handleDownloadQR = () => {
    const svg = document.querySelector("#qr-code svg");
    if (svg) {
      const svgData = new XMLSerializer().serializeToString(svg);
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      const img = new Image();
      
      img.onload = () => {
        canvas.width = img.width;
        canvas.height = img.height;
        ctx?.drawImage(img, 0, 0);
        const pngUrl = canvas.toDataURL("image/png");
        const downloadLink = document.createElement("a");
        downloadLink.href = pngUrl;
        downloadLink.download = "tatami-menu-qr.png";
        document.body.appendChild(downloadLink);
        downloadLink.click();
        document.body.removeChild(downloadLink);
      };
      
      img.src = "data:image/svg+xml;base64," + btoa(svgData);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="pt-24 pb-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              Our Menu
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated selection of authentic Asian delicacies
            </p>
          </div>

          {/* Menu Categories */}
          <div className="max-w-6xl mx-auto mb-16">
            {menuData.map((category, categoryIndex) => (
              <div key={categoryIndex} className="mb-12">
                <div className="mb-6">
                  <h2 className="text-3xl font-bold text-foreground mb-2">
                    {category.title}
                  </h2>
                  {category.subtitle && (
                    <p className="text-lg text-muted-foreground">
                      {category.subtitle}
                    </p>
                  )}
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {category.items.map((item, itemIndex) => (
                    <div
                      key={itemIndex}
                      className="bg-card rounded-xl p-5 shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 border border-border/50"
                    >
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-foreground pr-2">
                          {item.name}
                        </h3>
                        {item.isVegetarian && (
                          <Leaf className="w-5 h-5 text-green-600 flex-shrink-0" />
                        )}
                      </div>
                      
                      {item.description && (
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {item.description}
                        </p>
                      )}
                      
                      <div className="flex justify-between items-center">
                        <span className="text-xl font-bold text-primary">
                          {item.price}
                        </span>
                        {item.pieces && (
                          <span className="text-xs bg-secondary px-2 py-1 rounded">
                            {item.pieces}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* QR Code Section */}
          <div className="max-w-2xl mx-auto bg-card rounded-2xl p-8 shadow-[var(--shadow-card)] text-center">
            <h2 className="text-2xl lg:text-3xl font-bold text-foreground mb-4">
              Scan Our Menu
            </h2>
            <p className="text-muted-foreground mb-6">
              Access our full digital menu by scanning this QR code with your phone
            </p>
            
            <div className="inline-flex flex-col items-center gap-6 bg-white p-6 rounded-xl">
              <div id="qr-code">
                <QRCodeSVG
                  value={window.location.origin + "/menu"}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>
              <Button 
                onClick={handleDownloadQR}
                variant="outline"
                className="gap-2"
              >
                <Download className="w-4 h-4" />
                Download QR Code
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Menu;
