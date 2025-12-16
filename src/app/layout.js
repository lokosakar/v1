import { Space_Grotesk } from "next/font/google"; // 1. Ganti font ke Space Grotesk
import "./globals.css";
import { AntdRegistry } from "@ant-design/nextjs-registry";
import { ConfigProvider, theme } from "antd";

// 2. Setup Font
const spaceGrotesk = Space_Grotesk({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"] // Ambil variasi tipis sampe tebal
});

export const metadata = {
  title: "Lionel Liauw | Portfolio",
  description: "Creative Developer Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={spaceGrotesk.className}>
        <AntdRegistry>
          <ConfigProvider
            theme={{
              algorithm: theme.darkAlgorithm,
              token: {
                colorPrimary: "#ccff00",
                colorBgBase: "#050505",
                colorTextBase: "#ffffff",
                fontFamily: spaceGrotesk.style.fontFamily, // Pake font baru di AntD juga
              },
            }}
          >
            {/* Background Cinematic */}
            <div className="bg-noise"></div>
            <div className="bg-glow"></div>
            
            {children}
          </ConfigProvider>
        </AntdRegistry>
      </body>
    </html>
  );
}