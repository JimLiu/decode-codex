import { n as e } from "./rolldown-runtime-2d059c5e81f4.js";
import {
  $S as t,
  Bg as n,
  D7 as r,
  ED as i,
  Ein as a,
  Ejt as o,
  FE as s,
  GJt as c,
  GS as l,
  HD as u,
  IE as d,
  KJt as f,
  KS as p,
  LD as m,
  ME as h,
  ND as g,
  Nin as _,
  Oin as v,
  PE as y,
  Rin as b,
  US as x,
  VEt as S,
  WD as C,
  WS as w,
  YS as T,
  ZS as E,
  _7t as D,
  aS as O,
  cfn as k,
  eC as ee,
  eln as A,
  f7t as j,
  h7 as M,
  ikt as N,
  kjt as P,
  m7t as F,
  mkt as I,
  oS as te,
  rS as L,
  sfn as R,
  tC as z,
  tS as B,
  vtt as V,
  wD as H,
  zEt as U,
  zg as W,
} from "./app-shared-122c56612a72.js";
import {
  HXt as G,
  Jln as ne,
  LXt as K,
  RXt as q,
  VXt as J,
  Yln as Y,
  qln as X,
} from "./app-initial-69cd8dbddec5.js";
import { n as re, t as ie } from "./team-avatar-fef5b0ac6318.js";
function ae(e, t) {
  return e.flatMap((e) => {
    let n = oe[e.avatar_id];
    return n == null || e.url == null
      ? []
      : [
          {
            kind: `teamIcon`,
            value: e.avatar_id,
            metadata: {
              categoryId: n.categoryId,
              label: t.formatMessage(n.label),
              keywords: n.keywords,
              url: e.url,
            },
          },
        ];
  });
}
var oe;
function se() {
  return (se = e(() => {
    (v(),
      (oe = {
        teams_human_robot_high_five: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.teams_human_robot_high_five`,
            defaultMessage: `Human and robot high five`,
            description: `Accessible name and search label for a team icon depicting a human hand and a robot hand giving a high five in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `collaboration`, `robot`, `ai`, `high five`],
        },
        teams_round_meeting_table: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.teams_round_meeting_table`,
            defaultMessage: `Meeting table`,
            description: `Accessible name and search label for a team icon depicting a round meeting table in the Team Icons picker`,
          }),
          keywords: [
            `teamwork`,
            `meeting`,
            `table`,
            `discussion`,
            `collaboration`,
          ],
        },
        teams_relay_baton_handoff: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.teams_relay_baton_handoff`,
            defaultMessage: `Relay baton`,
            description: `Accessible name and search label for a team icon depicting a relay baton being handed from one person to another in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `relay`, `baton`, `handoff`, `coordination`],
        },
        teams_penguin_huddle: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.teams_penguin_huddle`,
            defaultMessage: `Penguin huddle`,
            description: `Accessible name and search label for a team icon depicting penguins huddled together in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `penguin`, `huddle`, `community`, `animal`],
        },
        teams_geese_formation: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.teams_geese_formation`,
            defaultMessage: `Flying geese`,
            description: `Accessible name and search label for a team icon depicting geese flying in formation in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `geese`, `birds`, `flight`, `formation`],
        },
        teams_honeycomb_cluster: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.teams_honeycomb_cluster`,
            defaultMessage: `Honeycomb`,
            description: `Accessible name and search label for a team icon depicting a cluster of honeycomb cells in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `honeycomb`, `bees`, `community`, `network`],
        },
        teams_shared_knowledge_bookends: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.teams_shared_knowledge_bookends`,
            defaultMessage: `Bookends`,
            description: `Accessible name and search label for a team icon depicting bookends holding shared books in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `knowledge`, `books`, `library`, `learning`],
        },
        teams_sticky_notes: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.teams_sticky_notes`,
            defaultMessage: `Sticky notes`,
            description: `Accessible name and search label for a team icon depicting a group of sticky notes in the Team Icons picker`,
          }),
          keywords: [`teamwork`, `notes`, `brainstorm`, `ideas`, `planning`],
        },
        productivity_calendar_page: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_calendar_page`,
            defaultMessage: `Calendar`,
            description: `Accessible name and search label for a team icon depicting a calendar page in the Team Icons picker`,
          }),
          keywords: [`calendar`, `schedule`, `planning`, `date`],
        },
        productivity_chat_message: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_chat_message`,
            defaultMessage: `Chat message`,
            description: `Accessible name and search label for a team icon depicting a chat message bubble in the Team Icons picker`,
          }),
          keywords: [`chat`, `message`, `communication`, `conversation`],
        },
        productivity_completed_task: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_completed_task`,
            defaultMessage: `Completed task`,
            description: `Accessible name and search label for a team icon depicting a completed task with a check mark in the Team Icons picker`,
          }),
          keywords: [`task`, `check`, `done`, `complete`, `checklist`],
        },
        productivity_email_message: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_email_message`,
            defaultMessage: `Email`,
            description: `Accessible name and search label for a team icon depicting an email message in the Team Icons picker`,
          }),
          keywords: [`email`, `mail`, `inbox`, `message`],
        },
        productivity_focus_timer: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_focus_timer`,
            defaultMessage: `Focus timer`,
            description: `Accessible name and search label for a team icon depicting a timer for focused work in the Team Icons picker`,
          }),
          keywords: [`focus`, `timer`, `time`, `productivity`],
        },
        productivity_meeting_clock: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_meeting_clock`,
            defaultMessage: `Meeting clock`,
            description: `Accessible name and search label for a team icon depicting a clock representing a meeting in the Team Icons picker`,
          }),
          keywords: [`meeting`, `clock`, `time`, `schedule`],
        },
        productivity_notification_bell: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_notification_bell`,
            defaultMessage: `Notification bell`,
            description: `Accessible name and search label for a team icon depicting a notification bell in the Team Icons picker`,
          }),
          keywords: [`notification`, `bell`, `alert`, `reminder`],
        },
        productivity_presentation_board: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_presentation_board`,
            defaultMessage: `Presentation board`,
            description: `Accessible name and search label for a team icon depicting a presentation board in the Team Icons picker`,
          }),
          keywords: [`presentation`, `slides`, `board`, `teaching`],
        },
        productivity_project_kanban: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_project_kanban`,
            defaultMessage: `Project board`,
            description: `Accessible name and search label for a team icon depicting a project board with task columns in the Team Icons picker`,
          }),
          keywords: [`project`, `kanban`, `board`, `tasks`, `planning`],
        },
        productivity_video_call_camera: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.productivity_video_call_camera`,
            defaultMessage: `Video call`,
            description: `Accessible name and search label for a team icon depicting a video camera representing a video call in the Team Icons picker`,
          }),
          keywords: [`video`, `call`, `camera`, `meeting`],
        },
        software_api_connector: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_api_connector`,
            defaultMessage: `API connector`,
            description: `Accessible name and search label for a team icon depicting a connector representing a software application programming interface in the Team Icons picker`,
          }),
          keywords: [
            `api`,
            `connector`,
            `integration`,
            `software`,
            `developer`,
          ],
        },
        software_bug: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_bug`,
            defaultMessage: `Software bug`,
            description: `Accessible name and search label for a team icon depicting an insect representing a software bug in the Team Icons picker`,
          }),
          keywords: [`bug`, `software`, `debug`, `testing`, `quality`],
        },
        software_code_brackets: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_code_brackets`,
            defaultMessage: `Code brackets`,
            description: `Accessible name and search label for a team icon depicting a pair of programming code brackets in the Team Icons picker`,
          }),
          keywords: [
            `code`,
            `brackets`,
            `software`,
            `developer`,
            `engineering`,
          ],
        },
        software_release_package: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_release_package`,
            defaultMessage: `Release package`,
            description: `Accessible name and search label for a team icon depicting a package representing a software release in the Team Icons picker`,
          }),
          keywords: [`release`, `package`, `shipping`, `software`, `delivery`],
        },
        software_server_rack: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_server_rack`,
            defaultMessage: `Server rack`,
            description: `Accessible name and search label for a team icon depicting a rack of computer servers in the Team Icons picker`,
          }),
          keywords: [
            `server`,
            `infrastructure`,
            `hosting`,
            `backend`,
            `software`,
          ],
        },
        software_system_gear: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_system_gear`,
            defaultMessage: `System gear`,
            description: `Accessible name and search label for a team icon depicting a gear representing system settings in the Team Icons picker`,
          }),
          keywords: [`system`, `gear`, `settings`, `operations`, `software`],
        },
        software_terminal_window: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_terminal_window`,
            defaultMessage: `Terminal`,
            description: `Accessible name and search label for a team icon depicting a computer command-line terminal window in the Team Icons picker`,
          }),
          keywords: [`terminal`, `command`, `shell`, `developer`, `software`],
        },
        software_version_branch: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.software_version_branch`,
            defaultMessage: `Version branch`,
            description: `Accessible name and search label for a team icon depicting a branching path representing software version control in the Team Icons picker`,
          }),
          keywords: [`version`, `branch`, `git`, `code`, `software`],
        },
        ai_audio_transcriber: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_audio_transcriber`,
            defaultMessage: `Audio transcription`,
            description: `Accessible name and search label for a team icon depicting an audio transcription symbol in the Team Icons picker`,
          }),
          keywords: [`ai`, `audio`, `transcription`, `speech`, `recording`],
        },
        ai_automation_gear: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_automation_gear`,
            defaultMessage: `Automation gear`,
            description: `Accessible name and search label for a team icon depicting a gear representing automated work in the Team Icons picker`,
          }),
          keywords: [`ai`, `automation`, `gear`, `workflow`, `operations`],
        },
        ai_chatbot_orb: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_chatbot_orb`,
            defaultMessage: `Chatbot`,
            description: `Accessible name and search label for a team icon depicting an orb representing a chatbot assistant in the Team Icons picker`,
          }),
          keywords: [`ai`, `chatbot`, `assistant`, `conversation`],
        },
        ai_generated_image: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_generated_image`,
            defaultMessage: `Generated image`,
            description: `Accessible name and search label for a team icon depicting a picture representing an AI-generated image in the Team Icons picker`,
          }),
          keywords: [`ai`, `image`, `generation`, `picture`, `art`],
        },
        ai_model_cube: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_model_cube`,
            defaultMessage: `Model cube`,
            description: `Accessible name and search label for a team icon depicting a cube representing an artificial intelligence model in the Team Icons picker`,
          }),
          keywords: [`ai`, `model`, `cube`, `machine learning`],
        },
        ai_neural_network: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.ai_neural_network`,
            defaultMessage: `Neural network`,
            description: `Accessible name and search label for a team icon depicting connected nodes representing an artificial neural network in the Team Icons picker`,
          }),
          keywords: [`ai`, `neural`, `network`, `machine learning`, `research`],
        },
        data_analytics_dashboard: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_dashboard`,
            defaultMessage: `Analytics dashboard`,
            description: `Accessible name and search label for a team icon depicting a data analytics dashboard in the Team Icons picker`,
          }),
          keywords: [`analytics`, `dashboard`, `data`, `metrics`, `reporting`],
        },
        data_analytics_database: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_database`,
            defaultMessage: `Database`,
            description: `Accessible name and search label for a team icon depicting a database storage symbol in the Team Icons picker`,
          }),
          keywords: [`database`, `data`, `storage`, `analytics`],
        },
        data_analytics_spreadsheet: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_spreadsheet`,
            defaultMessage: `Spreadsheet`,
            description: `Accessible name and search label for a team icon depicting a spreadsheet in the Team Icons picker`,
          }),
          keywords: [`spreadsheet`, `data`, `table`, `analysis`],
        },
        data_analytics_pie_chart: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_pie_chart`,
            defaultMessage: `Pie chart`,
            description: `Accessible name and search label for a team icon depicting a pie chart in the Team Icons picker`,
          }),
          keywords: [`pie`, `chart`, `data`, `analytics`, `proportion`],
        },
        data_analytics_scatter_plot: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_scatter_plot`,
            defaultMessage: `Scatter plot`,
            description: `Accessible name and search label for a team icon depicting a scatter plot in the Team Icons picker`,
          }),
          keywords: [`scatter`, `plot`, `data`, `analytics`, `research`],
        },
        data_analytics_forecast_trend: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_forecast_trend`,
            defaultMessage: `Forecast trend`,
            description: `Accessible name and search label for a team icon depicting a chart showing a forecast trend in the Team Icons picker`,
          }),
          keywords: [`forecast`, `trend`, `data`, `analytics`, `prediction`],
        },
        data_analytics_data_magnifier: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_data_magnifier`,
            defaultMessage: `Data magnifier`,
            description: `Accessible name and search label for a team icon depicting a magnifying glass over data in the Team Icons picker`,
          }),
          keywords: [`data`, `magnifier`, `search`, `analysis`, `research`],
        },
        data_analytics_business_report: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.data_analytics_business_report`,
            defaultMessage: `Business report`,
            description: `Accessible name and search label for a team icon depicting a business report in the Team Icons picker`,
          }),
          keywords: [`business`, `report`, `data`, `analytics`, `results`],
        },
        design_color_wheel: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_color_wheel`,
            defaultMessage: `Color wheel`,
            description: `Accessible name and search label for a team icon depicting a color wheel in the Team Icons picker`,
          }),
          keywords: [`design`, `color`, `wheel`, `palette`, `art`],
        },
        design_color_swatches: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_color_swatches`,
            defaultMessage: `Color swatches`,
            description: `Accessible name and search label for a team icon depicting a set of color swatches in the Team Icons picker`,
          }),
          keywords: [`design`, `color`, `swatches`, `palette`, `branding`],
        },
        design_typography_block: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_typography_block`,
            defaultMessage: `Typography`,
            description: `Accessible name and search label for a team icon depicting a block representing typography and letterforms in the Team Icons picker`,
          }),
          keywords: [`design`, `typography`, `font`, `letter`, `text`],
        },
        design_vector_pen_tool: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_vector_pen_tool`,
            defaultMessage: `Vector pen`,
            description: `Accessible name and search label for a team icon depicting a vector drawing pen tool in the Team Icons picker`,
          }),
          keywords: [`design`, `vector`, `pen`, `drawing`, `illustration`],
        },
        design_layer_stack: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_layer_stack`,
            defaultMessage: `Design layers`,
            description: `Accessible name and search label for a team icon depicting a stack of design layers in the Team Icons picker`,
          }),
          keywords: [`design`, `layers`, `stack`, `composition`],
        },
        design_image_editing_photo_pencil: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.design_image_editing_photo_pencil`,
            defaultMessage: `Photo editing`,
            description: `Accessible name and search label for a team icon depicting a photograph and pencil representing photo editing in the Team Icons picker`,
          }),
          keywords: [`design`, `image`, `photo`, `editing`, `pencil`],
        },
        art_craft_artist_palette: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.art_craft_artist_palette`,
            defaultMessage: `Artist palette`,
            description: `Accessible name and search label for a team icon depicting an artist's paint palette in the Team Icons picker`,
          }),
          keywords: [`art`, `craft`, `palette`, `painting`, `creative`],
        },
        art_craft_colored_pencils: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.art_craft_colored_pencils`,
            defaultMessage: `Colored pencils`,
            description: `Accessible name and search label for a team icon depicting colored drawing pencils in the Team Icons picker`,
          }),
          keywords: [`art`, `craft`, `pencils`, `drawing`, `creative`],
        },
        career_handshake: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.career_handshake`,
            defaultMessage: `Handshake`,
            description: `Accessible name and search label for a team icon depicting two hands shaking in the Team Icons picker`,
          }),
          keywords: [
            `career`,
            `handshake`,
            `partnership`,
            `agreement`,
            `teamwork`,
          ],
        },
        career_target: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.career_target`,
            defaultMessage: `Target`,
            description: `Accessible name and search label for a team icon depicting a target representing a goal in the Team Icons picker`,
          }),
          keywords: [`career`, `target`, `goal`, `objective`, `focus`],
        },
        career_project_roadmap: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.career_project_roadmap`,
            defaultMessage: `Project roadmap`,
            description: `Accessible name and search label for a team icon depicting a project roadmap in the Team Icons picker`,
          }),
          keywords: [`career`, `project`, `roadmap`, `strategy`, `planning`],
        },
        career_team_avatars: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.career_team_avatars`,
            defaultMessage: `Team members`,
            description: `Accessible name and search label for a team icon depicting a group of people represented by avatars in the Team Icons picker`,
          }),
          keywords: [`career`, `team`, `members`, `people`, `community`],
        },
        work_office_laptop: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.work_office_laptop`,
            defaultMessage: `Laptop`,
            description: `Accessible name and search label for a team icon depicting a laptop computer in the Team Icons picker`,
          }),
          keywords: [`work`, `office`, `laptop`, `computer`, `technology`],
        },
        work_office_employee_badge: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.work_office_employee_badge`,
            defaultMessage: `Employee badge`,
            description: `Accessible name and search label for a team icon depicting an employee identification badge in the Team Icons picker`,
          }),
          keywords: [`work`, `office`, `employee`, `badge`, `identity`],
        },
        work_office_desk_notebook: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.work_office_desk_notebook`,
            defaultMessage: `Desk notebook`,
            description: `Accessible name and search label for a team icon depicting a desk notebook in the Team Icons picker`,
          }),
          keywords: [`work`, `office`, `notebook`, `notes`, `writing`],
        },
        work_office_work_briefcase: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.work_office_work_briefcase`,
            defaultMessage: `Briefcase`,
            description: `Accessible name and search label for a team icon depicting a work briefcase in the Team Icons picker`,
          }),
          keywords: [`work`, `office`, `briefcase`, `business`, `career`],
        },
        finance_growth_chart: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.finance_growth_chart`,
            defaultMessage: `Growth chart`,
            description: `Accessible name and search label for a team icon depicting a chart showing financial growth in the Team Icons picker`,
          }),
          keywords: [`finance`, `growth`, `chart`, `business`, `revenue`],
        },
        security_shield: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.security_shield`,
            defaultMessage: `Security shield`,
            description: `Accessible name and search label for a team icon depicting a shield representing security in the Team Icons picker`,
          }),
          keywords: [`security`, `shield`, `protection`, `trust`, `safety`],
        },
        security_passkey: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.security_passkey`,
            defaultMessage: `Passkey`,
            description: `Accessible name and search label for a team icon depicting a passkey representing secure sign-in in the Team Icons picker`,
          }),
          keywords: [`security`, `passkey`, `key`, `login`, `authentication`],
        },
        security_fingerprint: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.security_fingerprint`,
            defaultMessage: `Fingerprint`,
            description: `Accessible name and search label for a team icon depicting a fingerprint in the Team Icons picker`,
          }),
          keywords: [`security`, `fingerprint`, `identity`, `authentication`],
        },
        finance_piggy_bank: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.finance_piggy_bank`,
            defaultMessage: `Piggy bank`,
            description: `Accessible name and search label for a team icon depicting a pig-shaped savings bank in the Team Icons picker`,
          }),
          keywords: [`finance`, `piggy bank`, `savings`, `budget`, `money`],
        },
        finance_stack_of_coins: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.finance_stack_of_coins`,
            defaultMessage: `Coins`,
            description: `Accessible name and search label for a team icon depicting a stack of coins in the Team Icons picker`,
          }),
          keywords: [`finance`, `coins`, `money`, `budget`, `savings`],
        },
        finance_invoice: {
          categoryId: `people`,
          label: a({
            id: `teams.icons.finance_invoice`,
            defaultMessage: `Invoice`,
            description: `Accessible name and search label for a team icon depicting a billing invoice in the Team Icons picker`,
          }),
          keywords: [`finance`, `invoice`, `billing`, `payment`, `business`],
        },
        science_astronomy_telescope: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_astronomy_telescope`,
            defaultMessage: `Telescope`,
            description: `Accessible name and search label for a team icon depicting an astronomy telescope in the Team Icons picker`,
          }),
          keywords: [
            `science`,
            `astronomy`,
            `telescope`,
            `space`,
            `exploration`,
          ],
        },
        science_atom_model: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_atom_model`,
            defaultMessage: `Atom`,
            description: `Accessible name and search label for a team icon depicting a model of an atom in the Team Icons picker`,
          }),
          keywords: [`science`, `atom`, `physics`, `research`],
        },
        science_dna_helix: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_dna_helix`,
            defaultMessage: `DNA helix`,
            description: `Accessible name and search label for a team icon depicting a DNA double helix in the Team Icons picker`,
          }),
          keywords: [`science`, `dna`, `biology`, `genetics`, `research`],
        },
        science_lab_flask: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_lab_flask`,
            defaultMessage: `Lab flask`,
            description: `Accessible name and search label for a team icon depicting a laboratory flask in the Team Icons picker`,
          }),
          keywords: [`science`, `lab`, `flask`, `chemistry`, `experiment`],
        },
        science_rocket_ship: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_rocket_ship`,
            defaultMessage: `Rocket`,
            description: `Accessible name and search label for a team icon depicting a rocket ship in the Team Icons picker`,
          }),
          keywords: [`science`, `rocket`, `space`, `launch`, `exploration`],
        },
        science_ringed_planet: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_ringed_planet`,
            defaultMessage: `Ringed planet`,
            description: `Accessible name and search label for a team icon depicting a planet with rings in the Team Icons picker`,
          }),
          keywords: [`science`, `planet`, `space`, `saturn`, `astronomy`],
        },
        science_space_satellite: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.science_space_satellite`,
            defaultMessage: `Satellite`,
            description: `Accessible name and search label for a team icon depicting a satellite in space in the Team Icons picker`,
          }),
          keywords: [`science`, `satellite`, `space`, `orbit`, `communication`],
        },
        education_microscope: {
          categoryId: `technology`,
          label: a({
            id: `teams.icons.education_microscope`,
            defaultMessage: `Microscope`,
            description: `Accessible name and search label for a team icon depicting a microscope in the Team Icons picker`,
          }),
          keywords: [
            `education`,
            `science`,
            `microscope`,
            `research`,
            `biology`,
          ],
        },
        animal_butterfly: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_butterfly`,
            defaultMessage: `Butterfly`,
            description: `Accessible name and search label for a team icon depicting a butterfly in the Team Icons picker`,
          }),
          keywords: [
            `animal`,
            `butterfly`,
            `nature`,
            `wings`,
            `transformation`,
          ],
        },
        animal_dolphin: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_dolphin`,
            defaultMessage: `Dolphin`,
            description: `Accessible name and search label for a team icon depicting a dolphin in the Team Icons picker`,
          }),
          keywords: [`animal`, `dolphin`, `ocean`, `sea`, `nature`],
        },
        animal_elephant: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_elephant`,
            defaultMessage: `Elephant`,
            description: `Accessible name and search label for a team icon depicting an elephant in the Team Icons picker`,
          }),
          keywords: [`animal`, `elephant`, `wildlife`, `nature`],
        },
        animal_honey_bee: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_honey_bee`,
            defaultMessage: `Honeybee`,
            description: `Accessible name and search label for a team icon depicting a honeybee in the Team Icons picker`,
          }),
          keywords: [`animal`, `bee`, `honey`, `nature`, `teamwork`],
        },
        animal_ladybug: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_ladybug`,
            defaultMessage: `Ladybug`,
            description: `Accessible name and search label for a team icon depicting a ladybug beetle in the Team Icons picker`,
          }),
          keywords: [`animal`, `ladybug`, `insect`, `nature`, `garden`],
        },
        animal_owl: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_owl`,
            defaultMessage: `Owl`,
            description: `Accessible name and search label for a team icon depicting an owl in the Team Icons picker`,
          }),
          keywords: [`animal`, `owl`, `bird`, `nature`, `wisdom`],
        },
        animal_sea_turtle: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_sea_turtle`,
            defaultMessage: `Sea turtle`,
            description: `Accessible name and search label for a team icon depicting a sea turtle in the Team Icons picker`,
          }),
          keywords: [`animal`, `turtle`, `ocean`, `sea`, `nature`],
        },
        animal_tiger: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.animal_tiger`,
            defaultMessage: `Tiger`,
            description: `Accessible name and search label for a team icon depicting a tiger in the Team Icons picker`,
          }),
          keywords: [`animal`, `tiger`, `cat`, `wildlife`, `nature`],
        },
        pet_cat_face: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.pet_cat_face`,
            defaultMessage: `Cat`,
            description: `Accessible name and search label for a team icon depicting a cat's face in the Team Icons picker`,
          }),
          keywords: [`pet`, `cat`, `animal`, `kitten`],
        },
        pet_dog_face: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.pet_dog_face`,
            defaultMessage: `Dog`,
            description: `Accessible name and search label for a team icon depicting a dog's face in the Team Icons picker`,
          }),
          keywords: [`pet`, `dog`, `animal`, `puppy`],
        },
        environment_science_recycling_loop: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.environment_science_recycling_loop`,
            defaultMessage: `Recycling`,
            description: `Accessible name and search label for a team icon depicting a loop of recycling arrows in the Team Icons picker`,
          }),
          keywords: [
            `environment`,
            `recycling`,
            `sustainability`,
            `reuse`,
            `nature`,
          ],
        },
        weather_rainbow: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.weather_rainbow`,
            defaultMessage: `Rainbow`,
            description: `Accessible name and search label for a team icon depicting a rainbow in the Team Icons picker`,
          }),
          keywords: [`weather`, `rainbow`, `color`, `nature`],
        },
        weather_sunny_forecast: {
          categoryId: `nature`,
          label: a({
            id: `teams.icons.weather_sunny_forecast`,
            defaultMessage: `Sunshine`,
            description: `Accessible name and search label for a team icon depicting a sunny weather forecast in the Team Icons picker`,
          }),
          keywords: [`weather`, `sun`, `sunny`, `forecast`, `nature`],
        },
        drink_coffee_cup: {
          categoryId: `food`,
          label: a({
            id: `teams.icons.drink_coffee_cup`,
            defaultMessage: `Coffee cup`,
            description: `Accessible name and search label for a team icon depicting a cup of coffee in the Team Icons picker`,
          }),
          keywords: [`drink`, `coffee`, `cup`, `cafe`, `break`],
        },
        entertainment_game_controller: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.entertainment_game_controller`,
            defaultMessage: `Game controller`,
            description: `Accessible name and search label for a team icon depicting a video game controller in the Team Icons picker`,
          }),
          keywords: [`entertainment`, `game`, `controller`, `gaming`, `play`],
        },
        entertainment_puzzle_piece: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.entertainment_puzzle_piece`,
            defaultMessage: `Puzzle piece`,
            description: `Accessible name and search label for a team icon depicting a jigsaw puzzle piece in the Team Icons picker`,
          }),
          keywords: [
            `entertainment`,
            `puzzle`,
            `piece`,
            `problem solving`,
            `play`,
          ],
        },
        music_headphones: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.music_headphones`,
            defaultMessage: `Headphones`,
            description: `Accessible name and search label for a team icon depicting a pair of headphones in the Team Icons picker`,
          }),
          keywords: [`music`, `headphones`, `audio`, `listening`, `sound`],
        },
        music_note: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.music_note`,
            defaultMessage: `Music note`,
            description: `Accessible name and search label for a team icon depicting a musical note in the Team Icons picker`,
          }),
          keywords: [`music`, `note`, `sound`, `song`],
        },
        celebration_winner_trophy: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.celebration_winner_trophy`,
            defaultMessage: `Trophy`,
            description: `Accessible name and search label for a team icon depicting a winner's trophy in the Team Icons picker`,
          }),
          keywords: [`celebration`, `trophy`, `winner`, `award`, `success`],
        },
        celebration_confetti_popper: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.celebration_confetti_popper`,
            defaultMessage: `Confetti popper`,
            description: `Accessible name and search label for a team icon depicting a party confetti popper in the Team Icons picker`,
          }),
          keywords: [`celebration`, `confetti`, `party`, `success`, `launch`],
        },
        sport_soccer_ball: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.sport_soccer_ball`,
            defaultMessage: `Soccer ball`,
            description: `Accessible name and search label for a team icon depicting a soccer ball, also called a football in the Team Icons picker`,
          }),
          keywords: [`sport`, `soccer`, `football`, `ball`, `team`],
        },
        sport_basketball: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.sport_basketball`,
            defaultMessage: `Basketball`,
            description: `Accessible name and search label for a team icon depicting a basketball in the Team Icons picker`,
          }),
          keywords: [`sport`, `basketball`, `ball`, `team`, `game`],
        },
        fitness_dumbbell: {
          categoryId: `activities`,
          label: a({
            id: `teams.icons.fitness_dumbbell`,
            defaultMessage: `Dumbbell`,
            description: `Accessible name and search label for a team icon depicting a dumbbell exercise weight in the Team Icons picker`,
          }),
          keywords: [`fitness`, `dumbbell`, `exercise`, `strength`, `health`],
        },
        place_mountain: {
          categoryId: `travel`,
          label: a({
            id: `teams.icons.place_mountain`,
            defaultMessage: `Mountain`,
            description: `Accessible name and search label for a team icon depicting a mountain in the Team Icons picker`,
          }),
          keywords: [`place`, `mountain`, `nature`, `adventure`, `summit`],
        },
        travel_navigation_compass: {
          categoryId: `travel`,
          label: a({
            id: `teams.icons.travel_navigation_compass`,
            defaultMessage: `Compass`,
            description: `Accessible name and search label for a team icon depicting a navigation compass in the Team Icons picker`,
          }),
          keywords: [
            `travel`,
            `navigation`,
            `compass`,
            `direction`,
            `exploration`,
          ],
        },
        travel_airplane: {
          categoryId: `travel`,
          label: a({
            id: `teams.icons.travel_airplane`,
            defaultMessage: `Airplane`,
            description: `Accessible name and search label for a team icon depicting an airplane in the Team Icons picker`,
          }),
          keywords: [`travel`, `airplane`, `plane`, `flight`, `journey`],
        },
        travel_camera: {
          categoryId: `travel`,
          label: a({
            id: `teams.icons.travel_camera`,
            defaultMessage: `Camera`,
            description: `Accessible name and search label for a team icon depicting a camera for travel photography in the Team Icons picker`,
          }),
          keywords: [`travel`, `camera`, `photography`, `photo`, `creative`],
        },
        education_classroom_globe: {
          categoryId: `travel`,
          label: a({
            id: `teams.icons.education_classroom_globe`,
            defaultMessage: `Globe`,
            description: `Accessible name and search label for a team icon depicting a classroom globe of the Earth in the Team Icons picker`,
          }),
          keywords: [`education`, `globe`, `world`, `earth`, `global`],
        },
        food_meal_pizza_slice: {
          categoryId: `food`,
          label: a({
            id: `teams.icons.food_meal_pizza_slice`,
            defaultMessage: `Pizza slice`,
            description: `Accessible name and search label for a team icon depicting a slice of pizza in the Team Icons picker`,
          }),
          keywords: [`food`, `meal`, `pizza`, `lunch`, `party`],
        },
      }));
  }))();
}
function ce(e) {
  let t = (0, ue.c)(30),
    {
      accountId: n,
      avatar: r,
      defaultOpen: i,
      disabled: a,
      modal: o,
      onSelect: s,
      placeholder: c,
      showEditIcon: l,
      size: u,
    } = e,
    d = i !== void 0 && i,
    f = a !== void 0 && a,
    p = o !== void 0 && o,
    m = l !== void 0 && l,
    g = u === void 0 ? `inline` : u,
    _ = b(),
    [v, y] = (0, de.useState)(d),
    x;
  t[0] === _
    ? (x = t[1])
    : ((x = _.formatMessage({
        id: `settings.teams.avatar.choose`,
        defaultMessage: `Choose team avatar`,
        description: `Accessible label for the button and popover for choosing a preset image for a workspace team`,
      })),
      (t[0] = _),
      (t[1] = x));
  let S = x,
    C = v && !f,
    w = c == null ? `ghost` : `secondary`,
    T = c == null ? `large` : `extraLarge`,
    E;
  t[2] !== r || t[3] !== c
    ? ((E =
        r == null && c != null
          ? c
          : (0, Z.jsx)(ie, { avatar: r, size: `large` })),
      (t[2] = r),
      (t[3] = c),
      (t[4] = E))
    : (E = t[4]);
  let D;
  t[5] === m
    ? (D = t[6])
    : ((D = m ? (0, Z.jsx)(M, {}) : null), (t[5] = m), (t[6] = D));
  let k;
  t[7] !== f ||
  t[8] !== S ||
  t[9] !== g ||
  t[10] !== E ||
  t[11] !== D ||
  t[12] !== w ||
  t[13] !== T
    ? ((k = (0, Z.jsx)(O, {
        asChild: !0,
        children: (0, Z.jsxs)(h, {
          className: `self-start`,
          "aria-label": S,
          color: w,
          disabled: f,
          radius: T,
          size: g,
          children: [E, D],
        }),
      })),
      (t[7] = f),
      (t[8] = S),
      (t[9] = g),
      (t[10] = E),
      (t[11] = D),
      (t[12] = w),
      (t[13] = T),
      (t[14] = k))
    : (k = t[14]);
  let ee = r?.avatar_id,
    A;
  t[15] !== r?.avatar_id || t[16] !== s
    ? ((A = (e) => {
        (e.avatar_id !== r?.avatar_id && s(e), y(!1));
      }),
      (t[15] = r?.avatar_id),
      (t[16] = s),
      (t[17] = A))
    : (A = t[17]);
  let j;
  t[18] !== n || t[19] !== ee || t[20] !== A
    ? ((j = (0, Z.jsx)(le, { accountId: n, selectedId: ee, onSelect: A })),
      (t[18] = n),
      (t[19] = ee),
      (t[20] = A),
      (t[21] = j))
    : (j = t[21]);
  let N;
  t[22] !== S || t[23] !== j
    ? ((N = (0, Z.jsx)(L, {
        className: `z-50 outline-hidden`,
        "aria-label": S,
        sideOffset: 6,
        unstyled: !0,
        children: j,
      })),
      (t[22] = S),
      (t[23] = j),
      (t[24] = N))
    : (N = t[24]);
  let P;
  return (
    t[25] !== p || t[26] !== k || t[27] !== N || t[28] !== C
      ? ((P = (0, Z.jsxs)(B, {
          modal: p,
          open: C,
          onOpenChange: y,
          children: [k, N],
        })),
        (t[25] = p),
        (t[26] = k),
        (t[27] = N),
        (t[28] = C),
        (t[29] = P))
      : (P = t[29]),
    P
  );
}
function le(e) {
  let t = (0, ue.c)(15),
    { accountId: n, selectedId: r, onSelect: i } = e,
    a = b(),
    { data: o, error: c, refetch: l } = D(m, n);
  if (o == null) {
    let e;
    return (
      t[0] !== c || t[1] !== l
        ? ((e = (0, Z.jsx)(J, {
            children: (0, Z.jsx)(`div`, {
              className: `flex items-center gap-2 p-2 text-sm text-secondary select-none`,
              role: `status`,
              children:
                c == null
                  ? (0, Z.jsxs)(Z.Fragment, {
                      children: [
                        (0, Z.jsx)(s, {}),
                        (0, Z.jsx)(_, {
                          id: `settings.teams.avatar.loading`,
                          defaultMessage: `Loading avatars…`,
                          description: `Loading message in the team avatar picker while fetching preset images`,
                        }),
                      ],
                    })
                  : (0, Z.jsxs)(`div`, {
                      className: `flex flex-col gap-2`,
                      children: [
                        (0, Z.jsx)(_, {
                          id: `settings.teams.avatar.loadError`,
                          defaultMessage: `Couldn't load avatars`,
                          description: `Error in the team avatar picker when fetching preset images fails`,
                        }),
                        (0, Z.jsx)(h, {
                          color: `secondary`,
                          onClick: () => void l(),
                          children: (0, Z.jsx)(_, { ...C.retry }),
                        }),
                      ],
                    }),
            }),
          })),
          (t[0] = c),
          (t[1] = l),
          (t[2] = e))
        : (e = t[2]),
      e
    );
  }
  let u;
  t[3] !== o.items || t[4] !== a
    ? ((u = ae(o.items, a)), (t[3] = o.items), (t[4] = a), (t[5] = u))
    : (u = t[5]);
  let d;
  t[6] !== r || t[7] !== u
    ? ((d = { teamIcons: { selectedIcon: r, choices: u } }),
      (t[6] = r),
      (t[7] = u),
      (t[8] = d))
    : (d = t[8]);
  let f;
  t[9] !== o.items || t[10] !== i
    ? ((f = (e) => {
        if (e.kind !== `teamIcon`) return;
        let t = o.items.find((t) => t.avatar_id === e.value);
        t != null && i(t);
      }),
      (t[9] = o.items),
      (t[10] = i),
      (t[11] = f))
    : (f = t[11]);
  let p;
  return (
    t[12] !== d || t[13] !== f
      ? ((p = (0, Z.jsx)(K, { capabilities: d, onSelect: f })),
        (t[12] = d),
        (t[13] = f),
        (t[14] = p))
      : (p = t[14]),
    p
  );
}
var ue, de, Z;
function fe() {
  return (fe = e(() => {
    ((ue = R()),
      j(),
      (de = k()),
      v(),
      y(),
      V(),
      te(),
      d(),
      q(),
      G(),
      u(),
      re(),
      se(),
      i(),
      (Z = A()));
  }))();
}
function pe(e) {
  let r = (0, _e.c)(55),
    {
      title: i,
      description: a,
      submitLabel: o,
      secondaryLabel: s,
      showCancel: c,
      footerLeading: u,
      danger: d,
      onSubmit: f,
      onSuccess: m,
      onClose: g,
      onSkip: v,
      secondaryAction: y,
      getErrorMessage: b,
      validationError: S,
      children: C,
      contentProps: T,
      contentOverflow: D,
      size: O,
    } = e,
    k = c === void 0 || c,
    A = d !== void 0 && d,
    j = O === void 0 ? `compact` : O,
    M = n(),
    [N, P] = (0, Q.useState)(null),
    F = N === `pending`,
    I = F ? null : (S ?? N),
    te = !F,
    L;
  r[0] !== F || r[1] !== g
    ? ((L = (e) => {
        !e && !F && g();
      }),
      (r[0] = F),
      (r[1] = g),
      (r[2] = L))
    : (L = r[2]);
  let R;
  r[3] !== b || r[4] !== M || r[5] !== F || r[6] !== f || r[7] !== m
    ? ((R = (e) => {
        (e.preventDefault(),
          e.stopPropagation(),
          !(F || f == null) &&
            (P(`pending`),
            f()
              .then((e) => {
                M() && (P(null), m(e));
              })
              .catch((e) => {
                M() && P(b(e));
              })));
      }),
      (r[3] = b),
      (r[4] = M),
      (r[5] = F),
      (r[6] = f),
      (r[7] = m),
      (r[8] = R))
    : (R = r[8]);
  let z;
  r[9] === i
    ? (z = r[10])
    : ((z = (0, $.jsx)(ee, { children: i })), (r[9] = i), (r[10] = z));
  let B;
  r[11] === a
    ? (B = r[12])
    : ((B = a == null ? void 0 : (0, $.jsx)(t, { children: a })),
      (r[11] = a),
      (r[12] = B));
  let V;
  r[13] !== z || r[14] !== B
    ? ((V = (0, $.jsx)(p, {
        children: (0, $.jsx)(l, { title: z, subtitle: B }),
      })),
      (r[13] = z),
      (r[14] = B),
      (r[15] = V))
    : (V = r[15]);
  let H;
  r[16] !== C || r[17] !== F
    ? ((H = C?.(F)), (r[16] = C), (r[17] = F), (r[18] = H))
    : (H = r[18]);
  let U;
  r[19] === I
    ? (U = r[20])
    : ((U =
        I == null
          ? null
          : (0, $.jsx)(p, {
              children: (0, $.jsx)(`div`, {
                className: `text-sm text-danger`,
                role: `alert`,
                children: (0, $.jsx)(_, { ...I }),
              }),
            })),
      (r[19] = I),
      (r[20] = U));
  let W;
  r[21] !== F || r[22] !== y
    ? ((W = y?.(F)), (r[21] = F), (r[22] = y), (r[23] = W))
    : (W = r[23]);
  let G;
  r[24] !== F ||
  r[25] !== g ||
  r[26] !== v ||
  r[27] !== y ||
  r[28] !== s ||
  r[29] !== k
    ? ((G =
        (k && y == null) || v != null
          ? (0, $.jsx)(h, {
              color: `secondary`,
              disabled: F,
              onClick: v ?? g,
              type: `button`,
              children:
                s ??
                (v == null
                  ? (0, $.jsx)(_, {
                      id: `settings.teams.dialog.cancel`,
                      defaultMessage: `Cancel`,
                      description: `Button that closes a team or membership dialog without saving`,
                    })
                  : (0, $.jsx)(_, {
                      id: `settings.teams.setup.members.button.skip`,
                      defaultMessage: `Skip`,
                      description: `Button that continues team creation without adding members`,
                    })),
            })
          : null),
      (r[24] = F),
      (r[25] = g),
      (r[26] = v),
      (r[27] = y),
      (r[28] = s),
      (r[29] = k),
      (r[30] = G))
    : (G = r[30]);
  let ne = A ? `danger` : `primary`,
    K = f == null,
    q;
  r[31] !== F || r[32] !== o || r[33] !== ne || r[34] !== K
    ? ((q = (0, $.jsx)(h, {
        color: ne,
        disabled: K,
        loading: F,
        type: `submit`,
        children: o,
      })),
      (r[31] = F),
      (r[32] = o),
      (r[33] = ne),
      (r[34] = K),
      (r[35] = q))
    : (q = r[35]);
  let J;
  r[36] !== u || r[37] !== W || r[38] !== G || r[39] !== q
    ? ((J = (0, $.jsx)(p, {
        children: (0, $.jsxs)(w, { children: [u, W, G, q] }),
      })),
      (r[36] = u),
      (r[37] = W),
      (r[38] = G),
      (r[39] = q),
      (r[40] = J))
    : (J = r[40]);
  let Y;
  r[41] !== H || r[42] !== U || r[43] !== J || r[44] !== R || r[45] !== V
    ? ((Y = (0, $.jsxs)(x, {
        as: `form`,
        onSubmit: R,
        children: [V, H, U, J],
      })),
      (r[41] = H),
      (r[42] = U),
      (r[43] = J),
      (r[44] = R),
      (r[45] = V),
      (r[46] = Y))
    : (Y = r[46]);
  let X;
  return (
    r[47] !== D ||
    r[48] !== T ||
    r[49] !== F ||
    r[50] !== j ||
    r[51] !== Y ||
    r[52] !== te ||
    r[53] !== L
      ? ((X = (0, $.jsx)(E, {
          open: !0,
          contentOverflow: D,
          contentProps: T,
          shouldIgnoreClickOutside: F,
          showDialogClose: te,
          size: j,
          onOpenChange: L,
          children: Y,
        })),
        (r[47] = D),
        (r[48] = T),
        (r[49] = F),
        (r[50] = j),
        (r[51] = Y),
        (r[52] = te),
        (r[53] = L),
        (r[54] = X))
      : (X = r[54]),
    X
  );
}
function me(e) {
  let t = (0, _e.c)(32),
    { accountId: n, team: i, onClose: o, onSaved: s } = e,
    l = F(c),
    u = b(),
    [d, f] = (0, Q.useState)(i?.name ?? ``),
    [m, h] = (0, Q.useState)(i?.description ?? ``),
    [v, y] = (0, Q.useState)(),
    x = i != null,
    S,
    w,
    T;
  t[0] === i
    ? ((S = t[1]), (w = t[2]), (T = t[3]))
    : ((S =
        i == null
          ? (0, $.jsx)(_, {
              id: `settings.teams.create.title`,
              defaultMessage: `Create a team`,
              description: `Title of the dialog for creating a workspace team`,
            })
          : (0, $.jsx)(_, { ...C.edit })),
      (w =
        i == null
          ? (0, $.jsx)(_, {
              id: `settings.teams.create.submit`,
              defaultMessage: `Create`,
              description: `Button that creates the workspace team entered in the dialog`,
            })
          : (0, $.jsx)(_, {
              id: `settings.teams.edit.submit`,
              defaultMessage: `Save changes`,
              description: `Button that saves changes to a workspace team's details`,
            })),
      (T = (e) =>
        i == null && e instanceof P && e.status === 403
          ? a({
              id: `settings.teams.create.forbidden`,
              defaultMessage: `You don't have permission to create teams in this workspace`,
              description: `Inline permission error in the create-team dialog when the server denies creating a shared work group in the current workspace. Team does not refer to a subscription plan. Short plain-text message with no placeholders.`,
            })
          : e instanceof P && e.status === 409
            ? C.nameConflict
            : e instanceof P && e.status === 403
              ? C.saveForbidden
              : C.saveError),
      (t[0] = i),
      (t[1] = S),
      (t[2] = w),
      (t[3] = T));
  let E;
  t[4] !== n || t[5] !== o || t[6] !== s || t[7] !== l
    ? ((E = (e) => {
        if (l.get(N) !== n) {
          o();
          return;
        }
        (o(), s?.(e));
      }),
      (t[4] = n),
      (t[5] = o),
      (t[6] = s),
      (t[7] = l),
      (t[8] = E))
    : (E = t[8]);
  let D;
  t[9] !== n ||
  t[10] !== v ||
  t[11] !== m ||
  t[12] !== d ||
  t[13] !== l ||
  t[14] !== i
    ? ((D =
        d.trim() === ``
          ? void 0
          : async () => {
              let e =
                i == null
                  ? U.start(
                      `team_create`,
                      {},
                      { shouldEmitAnalytics: () => l.get(N) === n },
                    )
                  : null;
              try {
                let t = await l.get(g).mutateAsync({
                  accountId: n,
                  teamId: i?.id ?? null,
                  fields: {
                    name: d.trim(),
                    description: m.trim(),
                    avatar:
                      v == null
                        ? void 0
                        : { type: v.type, avatar_id: v.avatar_id },
                  },
                });
                return (e?.end(), t);
              } catch (t) {
                let n = t;
                throw (e?.fail(`create_failed`), n);
              }
            }),
      (t[9] = n),
      (t[10] = v),
      (t[11] = m),
      (t[12] = d),
      (t[13] = l),
      (t[14] = i),
      (t[15] = D))
    : (D = t[15]);
  let O;
  t[16] !== n ||
  t[17] !== v ||
  t[18] !== m ||
  t[19] !== u ||
  t[20] !== d ||
  t[21] !== i
    ? ((O = (e) =>
        (0, $.jsxs)($.Fragment, {
          children: [
            (0, $.jsx)(p, {
              spacing: `large`,
              children: (0, $.jsx)(ce, {
                accountId: n,
                avatar: v ?? i?.avatar,
                disabled: e,
                modal: !0,
                onSelect: y,
                placeholder: i == null ? (0, $.jsx)(r, {}) : void 0,
                showEditIcon: i != null,
                size: i == null ? `iconLarge` : `medium`,
              }),
            }),
            (0, $.jsx)(p, {
              spacing: `large`,
              children: (0, $.jsxs)(`label`, {
                className: `flex flex-col gap-2 text-sm font-medium text-default`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: i == null ? `sr-only` : void 0,
                    children: (0, $.jsx)(_, {
                      id: `settings.teams.create.nameLabel`,
                      defaultMessage: `Name`,
                      description: `Label for the name of the new workspace team`,
                    }),
                  }),
                  (0, $.jsx)(X, {
                    autoFocus: !0,
                    disabled: e,
                    maxLength: 200,
                    placeholder:
                      i == null
                        ? u.formatMessage({
                            id: `settings.teams.create.namePlaceholder`,
                            defaultMessage: `Team name`,
                            description: `Placeholder for the name of a new workspace team`,
                          })
                        : void 0,
                    onChange: (e) => f(e.target.value),
                    required: !0,
                    value: d,
                  }),
                ],
              }),
            }),
            (0, $.jsx)(p, {
              spacing: `large`,
              children: (0, $.jsxs)(`label`, {
                className: `flex flex-col gap-2 text-sm font-medium text-default`,
                children: [
                  (0, $.jsx)(`span`, {
                    className: i == null ? `sr-only` : void 0,
                    children: (0, $.jsx)(_, {
                      id: `settings.teams.create.descriptionLabel`,
                      defaultMessage: `Description`,
                      description: `Label for the optional description of the new workspace team`,
                    }),
                  }),
                  (0, $.jsx)(ne, {
                    disabled: e,
                    focusIndicator: `border`,
                    maxLength: 2e3,
                    placeholder:
                      i == null
                        ? u.formatMessage({
                            id: `settings.teams.create.descriptionPlaceholder`,
                            defaultMessage: `Description—what does your team work on?`,
                            description: `Placeholder prompting for an optional description of what a new workspace team works on`,
                          })
                        : void 0,
                    onChange: (e) => h(e.target.value),
                    rows: i == null ? 3 : void 0,
                    value: m,
                    variant: i == null ? `compact` : `default`,
                  }),
                ],
              }),
            }),
          ],
        })),
      (t[16] = n),
      (t[17] = v),
      (t[18] = m),
      (t[19] = u),
      (t[20] = d),
      (t[21] = i),
      (t[22] = O))
    : (O = t[22]);
  let k;
  return (
    t[23] !== o ||
    t[24] !== x ||
    t[25] !== S ||
    t[26] !== w ||
    t[27] !== T ||
    t[28] !== E ||
    t[29] !== D ||
    t[30] !== O
      ? ((k = (0, $.jsx)(pe, {
          size: `feature`,
          showCancel: x,
          title: S,
          submitLabel: w,
          getErrorMessage: T,
          onClose: o,
          onSuccess: E,
          onSubmit: D,
          children: O,
        })),
        (t[23] = o),
        (t[24] = x),
        (t[25] = S),
        (t[26] = w),
        (t[27] = T),
        (t[28] = E),
        (t[29] = D),
        (t[30] = O),
        (t[31] = k))
      : (k = t[31]),
    k
  );
}
function he(e) {
  let t = (0, _e.c)(15),
    { accountId: n, canDelete: r, team: i, onClose: a, onDeleted: o } = e,
    s = F(c),
    l;
  t[0] === i.name
    ? (l = t[1])
    : ((l = (0, $.jsx)(_, {
        id: `settings.teams.delete.title`,
        defaultMessage: `Delete {teamName}?`,
        description: `Title of the confirmation dialog for permanently deleting the named workspace team`,
        values: { teamName: i.name },
      })),
      (t[0] = i.name),
      (t[1] = l));
  let u, d;
  t[2] === Symbol.for(`react.memo_cache_sentinel`)
    ? ((u = (0, $.jsx)(_, {
        id: `settings.teams.delete.description`,
        defaultMessage: `This team will be permanently deleted`,
        description: `Warning that confirms deleting a workspace team is permanent`,
      })),
      (d = (0, $.jsx)(_, { ...C.delete })),
      (t[2] = u),
      (t[3] = d))
    : ((u = t[2]), (d = t[3]));
  let f;
  t[4] !== n || t[5] !== r || t[6] !== o || t[7] !== s || t[8] !== i.id
    ? ((f = r
        ? async () => {
            (await s.get(H).mutateAsync({ accountId: n, teamId: i.id }), o());
          }
        : void 0),
      (t[4] = n),
      (t[5] = r),
      (t[6] = o),
      (t[7] = s),
      (t[8] = i.id),
      (t[9] = f))
    : (f = t[9]);
  let p = r ? void 0 : C.deleteForbidden,
    m;
  return (
    t[10] !== a || t[11] !== l || t[12] !== f || t[13] !== p
      ? ((m = (0, $.jsx)(pe, {
          danger: !0,
          title: l,
          description: u,
          submitLabel: d,
          getErrorMessage: ge,
          onClose: a,
          onSuccess: a,
          onSubmit: f,
          validationError: p,
        })),
        (t[10] = a),
        (t[11] = l),
        (t[12] = f),
        (t[13] = p),
        (t[14] = m))
      : (m = t[14]),
    m
  );
}
function ge(e) {
  return e instanceof P && e.status === 403 ? C.deleteForbidden : C.deleteError;
}
var _e, Q, $;
function ve() {
  return (ve = e(() => {
    ((_e = R()),
      j(),
      (Q = k()),
      v(),
      I(),
      y(),
      z(),
      T(),
      V(),
      Y(),
      S(),
      f(),
      u(),
      fe(),
      i(),
      W(),
      o(),
      ($ = A()));
  }))();
}
export { ce as a, ve as i, me as n, fe as o, pe as r, he as t };
//# sourceMappingURL=team-dialogs-2232421f0684.js.map
