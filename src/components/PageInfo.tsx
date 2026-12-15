import FeedbackWidget from "@/components/FeedbackWidget";
import { telWithExt } from "@/lib/busho";

type Props = {
  /** 部署名。src/lib/busho.ts にある部署なら、電話番号と内線はそこから引く(tel は書かない) */
  department: string;
  division?: string;
  /** 部署マスタにない窓口のときだけ書く */
  tel?: string;
  updated: string;
};

export default function PageInfo({ department, division, tel: telProp, updated }: Props) {
  const tel = telWithExt(department) ?? telProp;
  return (
    <>
      <FeedbackWidget />
      <div className="page-info-bar">
        <div className="page-info-contact">
          <span className="page-info-label">このページに関するお問い合わせ先</span>
          <span className="page-info-dept">
            {department}{division ? `　${division}` : ""}
          </span>
          {tel && <span className="page-info-tel">電話：{tel}</span>}
        </div>
        <div className="page-info-updated">最終更新日：{updated}</div>
      </div>
    </>
  );
}
