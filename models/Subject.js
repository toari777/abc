import mongoose from 'mongoose';
import { getKoreanDateString } from '../utils/dateUtils.js';

const subjectSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  lastCheckedDate: {
    type: String, // YYYY-MM-DD 형식으로 저장 (한국 시간 기준)
    default: null
  },
  isCheckedToday: {
    type: Boolean,
    default: false
  }
});

// 날짜 체크 메서드: 오늘 날짜가 아니면 체크 리셋
subjectSchema.methods.checkAndResetIfNeeded = function () {
  const today = getKoreanDateString(); // 한국 시간 기준 YYYY-MM-DD

  if (this.lastCheckedDate !== today) {
    this.isCheckedToday = false;
  }

  return this;
};

const Subject = mongoose.model('Subject', subjectSchema);

export default Subject;

