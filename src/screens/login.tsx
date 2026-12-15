import type { FormEvent } from "react";

const assetPathPrefix = "/assets";
const imgRadar = `${assetPathPrefix}/0c78d.svg`;

export default function PrihlasenieBezpecnostnyPracovnik() {
  const submitLogin = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    window.location.hash = "overview";
  };

  return (
    <div
      className="login-screen bg-[#f3f5f8] content-stretch flex flex-col items-start relative size-full"
      data-node-id="28:3713"
      data-name="Prihlásenie · Bezpečnostný pracovník"
    >
      <div
        className="bg-white border-[#dfe5ed] border-b border-solid content-stretch flex h-[64px] items-center justify-between overflow-clip px-[24px] relative shrink-0 w-full"
        data-node-id="28:3714"
        data-name="Application header"
      >
        <div
          className="content-stretch flex gap-[14px] items-center overflow-clip relative shrink-0"
          data-node-id="28:3715"
          data-name="Brand and workspace"
        >
          <div
            className="bg-[#285dd8] content-stretch flex items-center justify-center overflow-clip relative rounded-[6px] shrink-0 size-[30px]"
            data-node-id="28:3716"
            data-name="Brand mark"
          >
            <div className="relative shrink-0 size-[21px]" data-node-id="28:3717" data-name="radar">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgRadar} />
            </div>
          </div>
          <p
            className="[word-break:break-word] font-['Inter:Bold'] font-bold leading-[normal] not-italic relative shrink-0 text-[#14243f] text-[17px] whitespace-nowrap"
            data-node-id="28:3719"
          >
            netwatch
          </p>
          <div
            className="bg-[#dfe5ed] h-[20px] relative shrink-0 w-px"
            data-node-id="28:3720"
            data-name="Divider"
          />
          <p
            className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[12px] whitespace-nowrap"
            data-node-id="28:3721"
          >
            Sieťové centrum
          </p>
        </div>
        <p
          className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[10px] whitespace-nowrap"
          data-node-id="28:3735"
        >
          PRIHLÁSENIE DO SIEŤOVÉHO CENTRA
        </p>
      </div>
      <div
        className="content-stretch flex flex-col h-[872px] items-center justify-center overflow-clip relative shrink-0 w-full"
        data-node-id="28:3736"
        data-name="Sign-in area"
      >
        <form
          className="bg-white border border-[#dfe5ed] border-solid content-stretch flex flex-col gap-[24px] items-start overflow-clip p-[32px] relative rounded-[8px] shrink-0 w-[480px]"
          data-node-id="28:4637"
          data-name="Sign-in card"
          onSubmit={submitLogin}
        >
          <div
            className="[word-break:break-word] content-stretch flex flex-col gap-[8px] items-start leading-[1.45] not-italic overflow-clip relative shrink-0 w-[416px]"
            data-node-id="28:4638"
            data-name="Welcome"
          >
            <p
              className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#69768b] text-[10px] w-full"
              data-node-id="28:4639"
            >
              SIEŤOVÉ CENTRUM
            </p>
            <p
              className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#1d293d] text-[26px] w-full"
              data-node-id="28:4640"
            >
              Prihláste sa
            </p>
            <p
              className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] text-[13px] w-full"
              data-node-id="28:4641"
            >
              Pokračujte do monitorovania a analýzy siete.
            </p>
          </div>
          <div
            className="bg-[#edf3ff] content-stretch flex h-[42px] items-center overflow-clip p-[12px] relative rounded-[6px] shrink-0 w-[416px]"
            data-node-id="28:4642"
            data-name="Selected role"
          >
            <p
              className="[word-break:break-word] flex-[1_0_0] font-['Inter:Medium'] font-medium leading-[1.45] min-w-px not-italic relative text-[#285dd8] text-[12px]"
              data-node-id="28:4643"
            >
              Bezpečnostný pracovník
            </p>
          </div>
          <div
            className="content-stretch flex flex-col gap-[18px] items-start overflow-clip relative shrink-0 w-[416px]"
            data-node-id="28:4644"
            data-name="Account details"
          >
            <div
              className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[416px]"
              data-node-id="28:4645"
              data-name="Pracovný e-mail"
            >
              <label
                className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.45] min-w-full not-italic relative shrink-0 text-[#1d293d] text-[12px] w-[min-content]"
                data-node-id="28:4646"
                htmlFor="work-email"
              >
                Pracovný e-mail
              </label>
              <input
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[12px] relative rounded-[6px] shrink-0 w-[416px]"
                data-node-id="28:4647"
                data-name="Pracovný e-mail input"
                defaultValue="bezpecnost@firma.example"
                id="work-email"
                name="email"
                type="email"
                autoComplete="username"
                required
              />
            </div>
            <div
              className="content-stretch flex flex-col gap-[8px] items-start overflow-clip relative shrink-0 w-[416px]"
              data-node-id="28:4649"
              data-name="Heslo"
            >
              <label
                className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.45] min-w-full not-italic relative shrink-0 text-[#1d293d] text-[12px] w-[min-content]"
                data-node-id="28:4650"
                htmlFor="password"
              >
                Heslo
              </label>
              <input
                className="bg-white border border-[#dfe5ed] border-solid content-stretch flex h-[44px] items-center overflow-clip p-[12px] relative rounded-[6px] shrink-0 w-[416px]"
                data-node-id="28:4651"
                data-name="Heslo input"
                defaultValue="netwatch-demo"
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </div>
          </div>
          <button
            type="submit"
            className="bg-[#285dd8] content-stretch cursor-pointer flex h-[44px] items-center overflow-clip p-[12px] relative rounded-[6px] shrink-0 w-[416px]"
            data-node-id="28:4653"
            data-name="Prihlásiť sa"
          >
            <p
              className="[word-break:break-word] flex-[1_0_0] font-['Inter:Semi_Bold'] font-semibold leading-[1.45] min-w-px not-italic relative text-[13px] text-center text-white"
              data-node-id="28:4654"
            >
              Prihlásiť sa
            </p>
          </button>
          <div
            className="[word-break:break-word] bg-[#f8fafc] content-stretch flex flex-col gap-[6px] items-start leading-[1.45] not-italic overflow-clip p-[12px] relative rounded-[6px] shrink-0 text-[12px] w-[416px]"
            data-node-id="28:4655"
            data-name="Prototype account note"
          >
            <p
              className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#1d293d] w-full"
              data-node-id="28:4656"
            >
              Ukážkový účet prototypu
            </p>
            <p
              className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#69768b] w-full"
              data-node-id="28:4657"
            >
              Údaje sú predvyplnené. Tlačidlo otvorí ukážku aplikácie; nejde o skutočné overenie
              účtu.
            </p>
          </div>
        </form>
      </div>
      <div
        className="content-stretch flex h-[64px] items-center justify-center overflow-clip relative shrink-0 w-full"
        data-node-id="28:3737"
        data-name="Sign-in footer"
      >
        <p
          className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[normal] not-italic relative shrink-0 text-[#69768b] text-[11px] whitespace-nowrap"
          data-node-id="28:4658"
        >
          netwatch · Prototyp používateľského rozhrania
        </p>
      </div>
    </div>
  );
}
