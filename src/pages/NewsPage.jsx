import FooterLayout from "../components/layout/FooterLayout";
import NewsCard from "../components/cards/NewsCard";
import { news } from "../data/news";

export default function NewsPage() {
  return (
    <div className="flex flex-col min-h-dvh ">
      <h1 className="p-7 font-Anton text-[6rem] text-[#211e1e] leading-none">
        NEWS
      </h1>
      <div className="pb-25">
        {news.map((n) => {
          if (n === news[0])
            return (
              <NewsCard
                key={n.headline}
                date={n.date}
                headline={n.headline}
                info={n.detail}
                size="text-[3rem]"
                color="text-white bg-[#211e1e]"
                pin={true}
              ></NewsCard>
            );
          return (
            <NewsCard
              key={n.headline}
              date={n.date}
              headline={n.headline}
              info={n.detail}
            ></NewsCard>
          );
        })}
      </div>

      <FooterLayout className="" backgroundColor="bg-[#211e1e]"></FooterLayout>
    </div>
  );
}
